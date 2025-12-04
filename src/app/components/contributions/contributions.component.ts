import { Component, Input, OnInit, HostListener, OnDestroy } from '@angular/core';
import { GithubService } from '../../services/github.service';
import { EChartsOption } from 'echarts';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-contributions',
  templateUrl: './contributions.component.html',
  styleUrls: ['./contributions.component.scss']
})
export class ContributionsComponent implements OnInit, OnDestroy {

  @Input() username!: string;
  @Input() token: string = '';

  chartOption: EChartsOption = {};
  hasData = false;

  private dataForChart: [string, number][] = [];
  private apiSub?: Subscription;

  constructor(private githubService: GithubService) {}

  ngOnInit(): void {
    if (!this.token) {
      console.warn('No token → using mock data');
      this.loadMockData();
      return;
    }
    this.loadRealData();
  }

  ngOnDestroy(): void {
    this.apiSub?.unsubscribe();
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    if (!this.hasData) return;
    this.buildChart(this.dataForChart);
  }

  loadRealData() {
    this.apiSub = this.githubService.getContributions(this.username, this.token)
      .subscribe((res: any) => {
        const weeks = res?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
        if (!weeks || !Array.isArray(weeks) || weeks.length === 0) {
          console.warn('Invalid API response → mock fallback');
          this.loadMockData();
          return;
        }

        const arr: [string, number][] = [];
        weeks.forEach((week: any) => {
          (week.contributionDays || []).forEach((d: any) => {
            if (d?.date) arr.push([d.date, d.contributionCount || 0]);
          });
        });

        this.dataForChart = arr;
        this.buildChart(arr);
        this.hasData = true;
      }, err => {
        console.warn('API error → using mock', err);
        this.loadMockData();
      });
  }

  loadMockData() {
    const nowYear = new Date().getFullYear();
    const start = new Date(`${nowYear}-01-01`);
    const end = new Date(`${nowYear}-12-31`);
    const arr: [string, number][] = [];
    let d = new Date(start);
    while (d <= end) {
      arr.push([d.toISOString().split('T')[0], Math.floor(Math.random()*12)]);
      d.setDate(d.getDate()+1);
    }
    this.dataForChart = arr;
    this.buildChart(arr);
    this.hasData = true;
  }

  private buildChart(data: [string, number][]) {
    const width = window.innerWidth;
    let cellSize = 15;
    if (width < 480) cellSize = 10;
    else if (width < 768) cellSize = 12;
    else if (width < 1100) cellSize = 13;
    else cellSize = 15;

    this.chartOption = {
      tooltip: {
        formatter: (params: any) => `${params.value[0]} : <b>${params.value[1]} contributions</b>`
      },
      visualMap: {
        min: 0,
        max: 20,
        show: false,
        inRange: { color: ['#ebedf0','#c6e48b','#7bc96f','#239a3b','#196127'] }
      },
      calendar: {
        range: new Date().getFullYear(),
        cellSize: cellSize,
        top: 40,
        left: 20,
        right: 20,
        itemStyle: { borderWidth: 1, borderColor: '#ffffff' },
        yearLabel: { show: false },
        monthLabel: { nameMap: 'en', fontSize: Math.max(10, Math.floor(cellSize * 0.9)), color: '#333', margin: 12 },
        dayLabel: { nameMap: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], color: '#555', fontSize: Math.max(9, Math.floor(cellSize * 0.8)) }
      },
      series: [{
        type: 'heatmap',
        coordinateSystem: 'calendar',
        data: data
      }]
    };
  }
}
