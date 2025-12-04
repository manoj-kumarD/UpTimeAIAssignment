import { Component, Input, OnInit } from '@angular/core';
import { GithubService } from '../../services/github.service';

@Component({
  selector: 'app-profile-panel',
  templateUrl: './profile-panel.component.html',
  styleUrls: ['./profile-panel.component.scss']
})
export class ProfilePanelComponent implements OnInit {

  @Input() username!: string;
  user: any;

  constructor(private github: GithubService) {}

  ngOnInit(): void {
    this.github.getUser(this.username).subscribe(res => {
      this.user = res;
    });
  }
}
