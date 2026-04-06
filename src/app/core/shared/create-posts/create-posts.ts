import { Component } from '@angular/core';

@Component({
  selector: 'app-create-posts',
  imports: [],
  templateUrl: './create-posts.html',
  styleUrl: './create-posts.css',
})
export class CreatePosts {
  isModalOpen: boolean = false;

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }
}
