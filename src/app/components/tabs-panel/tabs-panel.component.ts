import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs-panel',
  templateUrl: './tabs-panel.component.html',
  styleUrls: ['./tabs-panel.component.scss']
})
export class TabsPanelComponent {

  active: string = 'repositories';

  select(tab: string) {
    this.active = tab;
  }

  repositories = [
    {
      name: "uptime-ai-frontend",
      description: "Angular-based UI for industrial AI insights and dashboards.",
      language: "TypeScript",
      stars: 120,
      updated: "3 days ago"
    },
    {
      name: "node-opcua-logger",
      description: "OPCUA client for logging machine data to InfluxDB.",
      language: "JavaScript",
      stars: 89,
      updated: "1 week ago"
    },
    {
      name: "complete-python-bootcamp",
      description: "Course files for Python Bootcamp.",
      language: "Python",
      stars: 230,
      updated: "2 weeks ago"
    }
  ];

  projects = [
    {
      title: "AI-Powered Analyst",
      description: "Intelligent monitoring system for industrial equipment.",
      tag: "AI/ML"
    },
    {
      title: "Industrial Data Pipeline",
      description: "Data ingestion system using Kafka + TimescaleDB.",
      tag: "Backend"
    }
  ];

  packages = [
    {
      name: "opcua-connector",
      description: "Lightweight OPC-UA client library.",
      version: "1.4.2"
    },
    {
      name: "uptimeai-utils",
      description: "Utility library for AI microsystems.",
      version: "2.0.1"
    }
  ];

}
