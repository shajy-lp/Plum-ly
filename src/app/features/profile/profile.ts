import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, NgModule, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../store/auth.actions';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule, CommonModule,FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class ProfileComponent implements OnInit {
  private store = inject(Store);
  userSvg!: SafeHtml;
  users: any[] = [];
  otherUsers: any[] = []; // Users excluding the logged-in user
  posts: any[] = [];
  activeStory: any = null;
  activeUserIndex = 0;
  activeStoryIndex = 0;
  yourStories: any[] = [];
  timerProgress = 0;
  timerInterval: any;
  currentIndex = 0;
  // Logged in user data
  currentUser: any;
  activeUserStories: any[] = [];

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer,
    private http: HttpClient
  ) { }

  data: any;

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) this.data = JSON.parse(storedUser);
    this.userSvg = this.sanitizer.bypassSecurityTrustHtml(this.data.pic);

    // LOAD USERS
    this.http.get<any[]>('http://localhost:3000/users').subscribe((users) => {
      this.users = users;
      // Separate current user from other users
      this.currentUser = users.find(user => user.id === "1");
      this.otherUsers = users.filter(user => user.id !== "1");
      this.yourStories = this.currentUser?.stories || [];
    });

    // LOAD POSTS
    this.http.get<any[]>('http://localhost:3000/posts').subscribe((posts) => {
      this.posts = posts.map(p => ({ ...p, currentIndex: 0 }));
    });
  }

  logout() {
    this.store.dispatch(AuthActions.logout());
  }

  // Check if current user has any stories
  hasStories(): boolean {
    return this.yourStories && this.yourStories.length > 0;
  }

  // Check if current user has unviewed stories
  hasUnviewedStories(): boolean {
    return this.hasStories() && this.yourStories.some((story: any) => !story.viewed);
  }

  openStory(user: any, index: number) {
    if (!user.stories || user.stories.length === 0) return;

    this.activeUserIndex = index;
    this.activeStoryIndex = 0;

    this.activeUserStories = user.stories;   // ⭐ NEW
    this.showStory();
  }

  openYourStory() {
    if (this.hasStories()) {
      this.activeUserIndex = -1;
      this.activeStoryIndex = 0;

      this.activeUserStories = this.yourStories;  // ⭐ NEW
      this.showYourStories();
    } else {
      this.addYourStory();
    }
  }

  showYourStories() {
    if (!this.hasStories()) {
      this.closeStory();
      return;
    }

    const story = this.yourStories[this.activeStoryIndex];
    if (!story) {
      this.closeStory();
      return;
    }

    this.activeStory = story;
    this.startTimer();
  }

  showStory() {
    if (this.activeUserIndex === -1) {
      this.showYourStories();
      return;
    }

    const user = this.otherUsers[this.activeUserIndex];
    if (!user?.stories?.length) {
      this.closeStory();
      return;
    }

    this.activeUserStories = user.stories;  // ⭐ IMPORTANT

    const story = user.stories[this.activeStoryIndex];
    if (!story) {
      this.closeStory();
      return;
    }

    story.viewed = true;
    this.activeStory = story;
    this.startTimer();
  }

  startTimer() {
    this.timerProgress = 0;
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timerProgress++;
      if (this.timerProgress >= 100) {
        this.nextStory();
      }
    }, 100);
  }

  onCanPlay(event: Event) {
  const video = event.target as HTMLVideoElement;
  video.play();
}

  closeStory() {
    clearInterval(this.timerInterval);
    this.activeStory = null;
    this.activeUserIndex = 0;
  }

  nextStory() {
    clearInterval(this.timerInterval);

    const stories = this.activeUserStories;   // ⭐ NEW

    if (this.activeStoryIndex < stories.length - 1) {
      this.activeStoryIndex++;
      this.activeStory = stories[this.activeStoryIndex];
      this.startTimer();
    } else {
      this.nextUser();
    }
  }

  prevStory() {
    clearInterval(this.timerInterval);
    if (this.activeUserIndex === -1) {
      if (this.activeStoryIndex > 0) {
        this.activeStoryIndex--;
        this.showYourStories();
      } else {
        this.closeStory();
      }
    } else {
      if (this.activeStoryIndex > 0) {
        this.activeStoryIndex--;
        this.showStory();
      } else {
        this.prevUser();
      }
    }
  }

  nextUser() {
    if (this.activeUserIndex === -1) {
      this.activeUserIndex = 0;
    } else if (this.activeUserIndex < this.otherUsers.length - 1) {
      this.activeUserIndex++;
    } else {
      this.closeStory();
      return;
    }

    this.activeStoryIndex = 0;
    this.showStory();
  }

  prevUser() {
    if (this.activeUserIndex > 0) {
      this.activeUserIndex--;
      const user = this.otherUsers[this.activeUserIndex];
      this.activeStoryIndex = user.stories.length - 1;
      this.showStory();
    } else if (this.activeUserIndex === 0) {
      // Move to current user's stories
      this.activeUserIndex = -1;
      this.activeStoryIndex = this.yourStories.length - 1;
      this.showYourStories();
    } else {
      this.closeStory();
    }
  }

  allViewed(user: any) {
    return user?.stories?.every((s: any) => s.viewed === true);
  }

  addYourStory() {
    document.getElementById('storyUploader')?.click();
  }

  uploadStory(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64img = reader.result as string;
      const newStory = {
        id: Date.now(),
        image: base64img,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        viewed: false
      };

      // Update local state first
      this.yourStories.unshift(newStory);

      // Update current user data
      this.currentUser.stories = this.yourStories;

      // Save to database
      this.http.put(`http://localhost:3000/users/1`, this.currentUser)
        .subscribe(() => {
          console.log('Story uploaded successfully');
        });
    };
    reader.readAsDataURL(file);
  }

  nextImage(post: any) {
    if (post.currentIndex < post.images.length - 1) {
      post.currentIndex++;
    }
  }

  prevImage(post: any) {
    if (post.currentIndex > 0) {
      post.currentIndex--;
    }
  }

  goToImage(post: any, index: number) {
    post.currentIndex = index;
  }


  isVideo(url: string): boolean {
    return url.includes('video') || url.endsWith('.mp4') || url.endsWith('.webm');
  }

  setVideoDuration(event: any) {
    clearInterval(this.timerInterval);
    const video = event.target;

    const duration = Math.floor(video.duration * 10); // e.g., 10 seconds shows 100%

    this.timerProgress = 0;
    this.timerInterval = setInterval(() => {
      this.timerProgress++;
      if (this.timerProgress >= 100) {
        this.nextStory();
      }
    }, duration);
  }

  toggleComments(post: any): void {
    post.showComments = !post.showComments;
    
    // Auto-focus comment input when opening comments
    if (post.showComments) {
      setTimeout(() => {
        const input = document.querySelector(`#post-${post.id} .comment-input`) as HTMLInputElement;
        if (input) {
          input.focus();
        }
      }, 100);
    }
  }

  addComment(post: any): void {
    if (!post.newCommentText?.trim()) return;
console.log(this.currentUser);

    const newComment = {
      id: this.generateId(),
      userId: this.currentUser.id,
      userName: this.currentUser.username,
      userProfilePic: this.getDefaultProfilePic(),
      text: post.newCommentText.trim(),
      createdAt: new Date().toISOString()
    };

    post.comments.push(newComment);
    post.newCommentText = '';
    
    // If comments weren't visible, show them
    if (!post.showComments) {
      post.showComments = true;
    }
  }

  deleteComment(post: any, comment: any): void {
    const index = post.comments.findIndex((c: { id: any; }) => c.id === comment.id);
    if (index !== -1) {
      post.comments.splice(index, 1);
    }
  }

  toggleLike(post: any) {
    console.log('hi');
    
  if (!post.isLiked) {
    post.likes += 1;
    post.isLiked = true;
  } else {
    post.likes -= 1;
    post.isLiked = false;
  }
}
private lastTap = 0;

handleDoubleTap(post: any) {
  const now = Date.now();
  const timeSinceLastTap = now - this.lastTap;

  if (timeSinceLastTap < 300) {
    // It's a double tap
    this.toggleLike(post);
  }

  this.lastTap = now;
}

isLiked(post: any) {
  return post.isLiked === true;
}

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d`;
    return date.toLocaleDateString();
  }

  getDefaultProfilePic(): string {
    return '/common/login-user.jpeg';
  }

  generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

}