import { Component, OnInit, ViewChild } from '@angular/core';
import { MasterDataService } from '../../../../core/services/master-data.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsersDialogComponent } from '../../dialog/users-dialog/users-dialog.component';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  displayedColumns: string[] = [
    'userId',
    'name',
    'username',
    'email',
    'contact',
    'role',
    'active',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  roles = ['Admin', 'User'];
  selectedRole: string | null = null;

  constructor(
    private master: MasterDataService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  loadUsers() {
    this.master.getUsers().subscribe((res) => {
      this.dataSource.data = res;
    });
  }

  filterByRole() {
    if (!this.selectedRole) {
      this.loadUsers();
      return;
    }

    this.dataSource.data = this.dataSource.data.filter(
      (u) => u.role === this.selectedRole
    );
  }

  addUser() {
    const ref = this.dialog.open(UsersDialogComponent, {
      width: '500px',
      data: null, // Add mode
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.loadUsers();
    });
  }

  editUser(user: any) {
    const ref = this.dialog.open(UsersDialogComponent, {
      width: '500px',
      data: user,
    });

    ref.afterClosed().subscribe((res) => {
      if (res) this.loadUsers();
    });
  }

  deleteUser(userId: number) {
    if (!confirm('Delete this user?')) return;

    this.master.deleteUser(userId).subscribe(() => {
      this.snack.open('User deleted', 'Close', { duration: 2000 });
      this.loadUsers();
    });
  }

  // Status Filter
  selectedStatus: string | null = null;

  filterUsers() {
    let data = this.dataSource.data;

    if (this.selectedStatus) {
      data = data.filter((u) => u.activeStatus === this.selectedStatus);
    }

    if (this.selectedRole) {
      data = data.filter((u) => u.role === this.selectedRole);
    }

    this.dataSource.data = data;
  }

  clearFilters() {
    this.selectedRole = null;
    this.selectedStatus = null;
    this.loadUsers();
  }
}
