import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  skills = ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'REST'];
}
