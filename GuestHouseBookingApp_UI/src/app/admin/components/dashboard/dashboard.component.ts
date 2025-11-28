import { Component, OnInit } from '@angular/core';
import {
  AdminDashboardStats,
  MonthlyBooking,
  RoomOccupancy,
  GuestHousePerformance,
  TimelineEvent,
} from '../../models/dashboard.models';

import { AdminDashboardService } from '../../services/admin-dashboard.service';
import { ChartType, ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  // ------------------ MAIN KPIs ------------------
  stats!: AdminDashboardStats;
  loadingStats = true;

  // ------------------ TIMELINE ------------------
  timeline: TimelineEvent[] = [];

  // ------------------ CHART TYPES ------------------
  doughnutChartType: ChartType = 'doughnut';
  barChartType: ChartType = 'bar';
  lineChartType: ChartType = 'line';

  // ------------------ BOOKING STATUS DOUGHNUT ------------------
  bookingChartData: ChartData<'doughnut'> = {
    labels: ['Approved', 'Pending', 'Cancelled'],
    datasets: [
      {
        data: [0, 0, 0],
        backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
      },
    ],
  };

  // ------------------ INVENTORY BAR CHART ------------------
  inventoryChartData: ChartData<'bar'> = {
    labels: ['Guest Houses', 'Rooms', 'Beds'],
    datasets: [
      {
        label: 'Count',
        data: [0, 0, 0],
        backgroundColor: ['#3f51b5', '#03a9f4', '#009688'],
      },
    ],
  };

  // ------------------ MONTHLY BOOKING TREND ------------------
  monthlyTrendData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        label: 'Bookings Per Month',
        data: [],
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33,150,243,0.3)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // ------------------ ROOM OCCUPANCY HEATMAP ------------------
  occupancyData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        label: 'Occupied Beds',
        data: [],
        backgroundColor: '#ef5350',
      },
      {
        label: 'Total Beds',
        data: [],
        backgroundColor: '#9e9e9e',
      },
    ],
  };

  // ------------------ GUEST HOUSE PERFORMANCE ------------------
  ghPerformanceData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        label: 'Approved Bookings',
        data: [],
        backgroundColor: '#4caf50',
      },
    ],
  };

  constructor(private admin: AdminDashboardService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loadStats();
    this.loadMonthlyBookings();
    this.loadRoomOccupancy();
    this.loadGHPerformance();
    this.loadTimeline();
  }

  // ------------------ LOAD STATS ------------------
  loadStats() {
    this.admin.getDashboardStats().subscribe((res) => {
      this.stats = res;
      this.loadingStats = false;

      this.bookingChartData.datasets[0].data = [
        res.approvedBookings,
        res.pendingBookings,
        res.cancelledBookings,
      ];

      this.inventoryChartData.datasets[0].data = [
        res.totalGuestHouses,
        res.totalRooms,
        res.totalBeds,
      ];
    });
  }

  // ------------------ MONTHLY BOOKINGS ------------------
  loadMonthlyBookings() {
    this.admin.getMonthlyBookings().subscribe((res: MonthlyBooking[]) => {
      this.monthlyTrendData.labels = res.map((x) => `M${x.month}`);
      this.monthlyTrendData.datasets[0].data = res.map((x) => x.count);
    });
  }

  // ------------------ ROOM OCCUPANCY ------------------
  loadRoomOccupancy() {
    this.admin.getRoomOccupancy().subscribe((res: RoomOccupancy[]) => {
      this.occupancyData.labels = res.map((x) => x.roomName);
      this.occupancyData.datasets[0].data = res.map((x) => x.occupiedBeds);
      this.occupancyData.datasets[1].data = res.map((x) => x.totalBeds);
    });
  }

  // ------------------ GUEST HOUSE PERFORMANCE ------------------
  loadGHPerformance() {
    this.admin.getGHPerformance().subscribe((res: GuestHousePerformance[]) => {
      this.ghPerformanceData.labels = res.map((x) => x.guestHouseName);
      this.ghPerformanceData.datasets[0].data = res.map(
        (x) => x.approvedBookings
      );
    });
  }

  // ------------------ TODAY'S ACTIVITY TIMELINE ------------------
  loadTimeline() {
    this.admin.getTodayTimeline().subscribe((res: TimelineEvent[]) => {
      this.timeline = res;
    });
  }
}
