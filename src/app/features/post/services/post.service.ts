import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Post } from '../models/post.model';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PostService {
  private base = 'http://localhost:3000/posts';

  constructor(private http: HttpClient) {}

  getFeed(page = 1, limit = 5) {
    const params = new HttpParams()
      .set('_page', String(page))
      .set('_limit', String(limit))
      .set('_sort', 'createdAt')
      .set('_order', 'desc');
    return this.http.get<Post[]>(this.base, { params, observe: 'response' }).pipe(
      map(resp => {
        const total = Number(resp.headers.get('x-total-count')) || resp.body!.length;
        return { items: resp.body!, total };
      })
    );
  }

  createPost(caption: string, imageUrl: string) {
    return this.http.post<Post>(this.base, { caption, imageUrl, createdAt: new Date().toISOString(), likesCount: 0 });
  }

  likePost(postId: string) {
    return this.http.post<{ postId: string; likesCount: number }>(`${this.base}/${postId}/like`, {});
  }

  getLatestPostsSince(since: string) {
  return this.http.get<Post[]>(`http://localhost:3000/posts?createdAt_gte=${since}&_sort=createdAt&_order=desc`);
}
}
