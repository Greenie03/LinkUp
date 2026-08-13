import { Injectable } from '@nestjs/common';
import { Neo4jService } from 'src/neo4j/neo4j.service';
import { UserService } from 'src/user/user.service';

@Injectable()
export class ConnectionService {
    constructor(
        private readonly neo4jService: Neo4jService,
        private readonly userService: UserService
    ){}

    async connectionRequest(sender_id: string, receiver_id: string){
        //Verifier que les deux utilisateurs existent

        const result = await this.neo4jService.write(
            "MATCH (sender:User) "+
            "WHERE elementId(sender)=$sender_id "+
            "MATCH (receiver:User) " + 
            "WHERE elementId(receiver)=$receiver_id " +
            "MERGE (sender)-[c:connection]->(receiver)" +
            "ON CREATE SET c.status=0, c.request_date=datetime();",
            {
                "sender_id": sender_id,
                "receiver_id": receiver_id,
            })
    }
}
