import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MasterDataService {
  constructor(private api: ApiService) {}

  // GuestHouse
  getGuestHouses(): Observable<any[]> {
    return this.api.get<any[]>('GuestHouse');
  }
  getGuestHouse(id: number) {
    return this.api.get<any>(`GuestHouse/${id}`);
  }
  createGuestHouse(payload: any) {
    return this.api.post('GuestHouse', payload);
  }
  updateGuestHouse(id: number, payload: any) {
    return this.api.put(`GuestHouse/${id}`, payload);
  }
  deleteGuestHouse(id: number) {
    return this.api.delete(`GuestHouse/${id}`);
  }

  // Rooms
  getAllRooms() {
    return this.api.get<any[]>('Room');
  }

  getRoomsByGuestHouse(guestHouseId: number) {
    return this.api.get<any[]>(`Room/byGuestHouse/${guestHouseId}`);
  }
  createRoom(payload: any) {
    return this.api.post('Room', payload);
  }
  updateRoom(id: number, payload: any) {
    return this.api.put(`Room/${id}`, payload);
  }
  deleteRoom(id: number) {
    return this.api.delete(`Room/${id}`);
  }

  // Beds
  getAllBeds() {
    return this.api.get<any[]>('Bed');
  }

  getBedsByRoom(roomId: number) {
    return this.api.get<any[]>(`Bed/byRoom/${roomId}`);
  }
  createBed(payload: any) {
    return this.api.post('Bed', payload);
  }
  updateBed(id: number, payload: any) {
    return this.api.put(`Bed/${id}`, payload);
  }
  deleteBed(id: number) {
    return this.api.delete(`Bed/${id}`);
  }

  // Users (Admin)
  getUsers() {
    return this.api.get<any[]>('Auth/all-users');
  }

  createUser(payload: any) {
    return this.api.post('Auth/register', payload);
  }

  updateUser(userId: number, payload: any) {
    return this.api.put(`Auth/update-user/${userId}`, payload);
  }

  deleteUser(id: number) {
    return this.api.delete(`User/${id}`);
  } // if you add user delete API
}
