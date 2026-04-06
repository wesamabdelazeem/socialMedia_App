import { Component } from '@angular/core';
import { CreatePosts } from '../../core/shared/create-posts/create-posts';

@Component({
  selector: 'app-home',
  imports: [CreatePosts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
