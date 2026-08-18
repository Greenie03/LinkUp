import { Body, Controller, Get, Post, Param, Query, Request, Delete, Patch } from '@nestjs/common';
import { AppService } from './app.service';
import { UserService } from './user/user.service';
import { User } from './entity/user.entity';
import { SignInDto } from './dto/sign-in.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UpdateUserDto } from './dto/update-user.dto';
import { ConnectionService } from './connection/connection.service';
import { ConnectionRequestDto } from './dto/connection-request.dto';
import { ConnectionUpdateDto } from './dto/connection-update.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
              private readonly userService: UserService,
              private readonly connectionService: ConnectionService
  ) {}

  @UseGuards(AuthGuard("jwt"))
  @Get("me")
  async getCurrentUser(@Request() req): Promise<User> {
    const user = await this.userService.getUserById(req.user.userId);
    return user;
  }

  @UseGuards(AuthGuard("jwt"))
  @Patch("me")
  async updateCurrentUser(@Request() req, @Body() body: UpdateUserDto) {
    const user = await this.userService.updateUser(req.user.userId, body);
    return user;
  }

  @UseGuards(AuthGuard("jwt"))
  @Delete("me")
  async deleteCurrentUser(@Request() req) {
    this.userService.deleteUser(req.user.userId);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get("me/connections")
  getCurrentUsersConnections(@Request() req): string {
    return "/me/connections : Successful endpoint!";
  }
  
  @UseGuards(AuthGuard("jwt"))
  @Get("users")
  async getAllUsers(): Promise<User[]> {
    const users = await this.userService.getAllUsers();
    return users
  }
  
  @UseGuards(AuthGuard("jwt"))
  @Get("users/:id")
  async getUser(@Param('id') id: string): Promise<User> {
    const user = await this.userService.getUserById(id)
    return user
  }

  @UseGuards(AuthGuard("jwt"))
  @Get("search")
  async search(@Query('q') q: string): Promise<User[]> {
    const res = await this.userService.search(q)
    return res
  }

  @Get("connections")
  async get_all_connections(){
    const res = await this.connectionService.getAllConnections()
    return res
  }

  @UseGuards(AuthGuard("jwt"))
  @Post("connections")
  async connection_request(@Request() req, @Body() body: ConnectionRequestDto){
    const res = await this.connectionService.connectionRequest(req.user.userId, body.receiverId)
    return res
  }

  @Get("connections/:id")
  async get_connection(@Param('id') id: string){
    const res = await this.connectionService.getConnection(id)
    return res
  }

  @Get("users/:id/connections")
  async get_connections(@Param('id') id: string) {
    const res = await this.connectionService.getUserConnections(id)
    return res
  }

  @UseGuards(AuthGuard("jwt"))
  @Patch("me/connections/:id")
  async update_connection(@Request() req, @Param('id') id: string, @Body() body: ConnectionUpdateDto) {
    this.connectionService.updateConnectionStatus(req.user.userId, id, body.status)
  }

  @UseGuards(AuthGuard("jwt"))
  @Delete("me/connections/:id")
  async delete_connection(@Request() req, @Param('id') id: string) {
    this.connectionService.deleteConnection(req.user.userId, id);
  }

}
