import { Injectable } from '@nestjs/common';
import { ConflictException, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { User } from 'src/entity/user.entity';
import { Neo4jService } from 'src/neo4j/neo4j.service';
import * as bcrypt from "bcrypt";
import { SignInDto } from 'src/dto/sign-in.dto';
import { Record } from 'neo4j-driver';
import { UpdateUserDto } from 'src/dto/update-user.dto';

@Injectable()
export class UserService {
    
    constructor(private readonly neo4jService: Neo4jService){}

    async createUser(signInDto: SignInDto): Promise<any> {
        if(await this.userHasName(signInDto.name)){
            throw new ConflictException('Ce nom est déjà utilisé.');
        }
        if(await this.userHasMail(signInDto.email)){
            throw new ConflictException('Cet email est déjà utilisé.');
        }
        const hash = await bcrypt.hash(signInDto.password, 10)
        const result = await this.neo4jService.write(
            "CREATE (n:User{name: $name, email: $email, hash: $hash, date_joined: datetime()}) RETURN elementId(n) AS id, n.name AS name, n.email AS email;", 
            {"name": signInDto.name, "email": signInDto.email,"hash": hash}
        )
        const record = result.records[0];
        if (!record) {
            throw new InternalServerErrorException(
                'Impossible de créer l’utilisateur.',
            );
        }

        return this.mapUser(record)
        
    }

    async getUserById(id: string): Promise<User> {
        const result = await this.neo4jService.read(
            "MATCH (n:User) WHERE elementId(n)=$id RETURN elementId(n) AS id, n.name AS name, n.email AS email LIMIT 25;", 
            {"id": id}
        )
        const record = result.records[0];

        if (!record) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return this.mapUser(record)
    }

    async search(q: string): Promise<User[]> {
        const result = await this.neo4jService.read("MATCH (n:User) WHERE n.name =~ $q RETURN elementId(n) AS id, n.name, n.email LIMIT 25;", {"q": '(?i).*'+q+'.*'})
        const users = result.records.map(record => {
            return new User(record.get('id'), record.get('n.name'), record.get('n.email'))
        })
        return users
    }

    private mapUser(record: Record): User {
    return new User(
        record.get("id"),
        record.get("name"),
        record.get("email"),
    );
}

    async userHasName(name: string): Promise<boolean> {
        const result = await this.neo4jService.read("MATCH (n:User {name: $name}) RETURN elementId(n) AS id, n.name AS name, n.email AS email LIMIT 25;", {"name": name})
        const record = result.records[0];

        return record != undefined;
    }

    async userHasMail(email: string): Promise<boolean> {
        const result = await this.neo4jService.read("MATCH (n:User {email: $email}) RETURN elementId(n) AS id, n.name AS name, n.email AS email LIMIT 25;", {"email": email})
        const record = result.records[0];

        return record != undefined;
    }

    async getAllUsers(): Promise<User[]> {
        const result = await this.neo4jService.read("MATCH (n:User) RETURN elementId(n) AS id, n.name AS name, n.email AS email LIMIT 25;", {})
        const users = result.records.map(record => {
            return this.mapUser(record)
        })
        return users;
    }

    async findByEmail(email: string) {
        const result = await this.neo4jService.read("MATCH (n:User {email: $email}) RETURN elementId(n) AS id, n.name AS name, n.email AS email, n.hash AS hash LIMIT 25;", {"email": email})
        const record = result.records[0]

        if(!record){
            throw new NotFoundException(`User with email ${email} not found`);
        }

        return {
            "infos": new User(record.get('id'), record.get('name'), record.get('email')),
            "hash": record.get('hash')
        }

    }

    async validateCredentials(email: string, password: string) {
        const user = await this.findByEmail(email);
        const ok = await bcrypt.compare(password, user.hash);
        return ok ? user.infos : null;
    }

    async updateUser(id:string, updateUser: UpdateUserDto): Promise<User>{
        const result = await this.neo4jService.write(
            "MATCH (n:User) WHERE elementId(n)=$id SET n.email=$email, n.name=$name RETURN elementId(n) AS id, n.name as name, n.email AS email;",
            {
                "id": id,
                "email": updateUser.email,
                "name": updateUser.name
            }
        )

        const record = result.records[0];

        if (!record) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return this.mapUser(record)
    }

    async deleteUser(id: string) {
        await this.neo4jService.write(
            "MATCH (n:User) WHERE elementId(n)=$id DETACH DELETE n;", 
            {"id": id}
        )
    }
}
