import { Component } from '@angular/core';

import { ChartDataset, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
@Component({
  selector: 'app-charts',
  imports: [BaseChartDirective],
  templateUrl: './charts.html',
  styleUrl: './charts.css'
})
export class Charts {
  deptLabels = ['Génie Mécanique', 'Informatique', 'Électrique', 'Énergétique'];
  deptData: ChartDataset<'pie', number[]> = {
    data: [29, 23, 27, 21],
    backgroundColor: ['#06b6d4', '#6366f1', '#a855f7', '#22c55e']
  };

  gradeLabels = ['Maître Assistant', 'Maître de Conférences', 'Professeur'];
  gradeData: ChartDataset<'pie', number[]> = {
    data: [35, 30, 50],
    backgroundColor: [ '#3b82f6', '#f59e0b', '#22c55e'],
  };

  lineLabels = ['2020-2021', '2021-2022', '2022-2023', '2023-2024'];
  lineData: ChartDataset<'bar', number[]> = {
    data: [55, 65, 120, 95],
    backgroundColor: [ '#3b82f6', '#f59e0b', '#22c55e', '#ef4444'],
    label: '',
    
  };

  statusLabels = ['En cours', 'Non soumis', 'Payé', 'Vérifié'];
  statusData: ChartDataset<'pie', number[]> = {
    data: [17, 25, 38, 21],
    backgroundColor: ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b']
  };

  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false, // crucial for dynamic height
    plugins: {
      legend: {
        
        position: 'bottom',
        labels: {
          color: '#6b7280', // text-gray-500
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        enabled: true
      }
    },
  };

  lineChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false, // crucial for dynamic height
    plugins: {
      legend: { 
        display: false 
      },
      tooltip: {
        enabled: true
      }
    },
  };
  
}
