import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { Chart, PieController, ArcElement, Legend, Tooltip } from 'chart.js';
import { AnalysisService } from '../../../services/analysis.service';

Chart.register(PieController, ArcElement, Legend, Tooltip);

@Component({
  standalone: false,
  selector: 'app-ageinterval',
  templateUrl: './ageinterval.component.html',
  styleUrls: ['./ageinterval.component.css']
})
export class AgeintervalComponent implements OnInit, OnDestroy {
  @ViewChild('chartCanvas', { static: true }) chartCanvas: ElementRef<HTMLCanvasElement>;
  ageInterval: any;
  private chart?: Chart;

  constructor(private analysis: AnalysisService) { }

  getAgeInterval() {
    this.analysis.getAgeInterval()
    .subscribe(data => {
      this.ageInterval = data;
      this.chart?.destroy();
      this.chart = new Chart(this.chartCanvas.nativeElement, {
        type: 'pie',
        data: {
          labels: ["<30", "31-40", "41-50", "51-60", ">60"],
          datasets: [
            {
              label: "My Stats Chart",
              data: [0, 1, 2, 3, 4].map(i => Number(data[i].Numbers)),
              backgroundColor: ['#1abc9c', '#3498db', '#9b59b6', '#bdc3c7', '#f39c12']
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    });
  }

  ngOnInit(): void {
    this.getAgeInterval();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
