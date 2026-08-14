import { Injectable } from '@nestjs/common';
import { Neo4jService } from 'src/neo4j/neo4j.service';
import { UserService } from 'src/user/user.service';

@Injectable()
export class ConnectionService {
    constructor(
        private readonly neo4jService: Neo4jService,
        private readonly userService: UserService
    ){}

    //Create a connection request from sender user to receiver user
    async connectionRequest(sender_id: string, receiver_id: string){
        //Verifier que les deux utilisateurs existent

        const result = await this.neo4jService.write(
            "MATCH (sender:User) "+
            "WHERE elementId(sender)=$sender_id "+
            "MATCH (receiver:User) " + 
            "WHERE elementId(receiver)=$receiver_id " +
            "MERGE (sender)-[c:connection]->(receiver)" +
            "ON CREATE SET c.status=0, c.created_at=datetime();",
            {
                "sender_id": sender_id,
                "receiver_id": receiver_id,
            })
    }

    //Returns user's connections from the user ID
    async getUserConnection(id: string){
        const result = await this.neo4jService.read(
            "MATCH (user:User) " +
            "WHERE elementId(user)=$id " +
            "MATCH (user)-[c:connection]-(receiver:User) " +
            "WHERE c.status=2 " +
            "RETURN elementId(user) AS sender_id, elementId(receiver) AS receiver_id, c.status AS status, c.created_at AS created_at;"
        , {"id": id})

        const connections = result.records.map(record => {
            return {
                "user": record.get('receiver_id'),
                "status": record.get('status'),
                "created_at": record.get('created_at'),
            }
        })

        return connections
    }

    //update connection status to the specified new status using the receiver user's ID
    async updateConnectionStatus(user_id, receiver_id: string, status: number){
        this.neo4jService.write(
            "MATCH (user:User)-[c:connection]-(receiver:User) WHERE elementId(receiver)=$receiver_id AND elementid(user)=$userId SET c.status=status;",
            {
                "receiver_id": receiver_id,
                "userId": user_id,
                "status": status
            }
        )
    }

    //Delete connection with receiver user's ID
    async deleteConnection(user_id: string, receiver_id: string){
        this.neo4jService.write(
            "MATCH (user:User)-[c:connection]-(receiver:User) WHERE elementId(receiver)=$receiver_id AND elementid(user)=$userId DELETE c;",
            {
                "receiver_id": receiver_id,
                "userId": user_id
            }
        )
    }
}
