import { Routes } from '@angular/router';
import { BooksList } from './components/books-list/books-list';
import { UsersList } from './components/users-list/users-list';
import { BookCardAdd } from './components/book-card-add/book-card-add';
import { UserCardAdd } from './components/user-card-add/user-card-add';
import { PrestarbookList } from './components/prestarbook-list/prestarbook-list';
import { PrestarbookCardAdd } from './components/prestarbook-card-add/prestarbook-card-add';
import { UserPrestarHist } from './components/user-prestar-hist/user-prestar-hist';

export const routes: Routes = [
    { path: '', redirectTo: '/books-list', pathMatch: 'full' },
    { path: 'books-list', component: BooksList },
    { path: 'books-add/:id', component: BookCardAdd },
    { path: 'books-add', component: BookCardAdd },
    { path: 'user-add', component: UserCardAdd },
    { path: 'users-list', component: UsersList },
    { path: 'user-prestar-hist/:id', component: UserPrestarHist },
    { path: 'prestarbook-list', component: PrestarbookList },
    { path: 'prestarbook-add', component: PrestarbookCardAdd },
    { path: 'prestarbook-add/:id', component: PrestarbookCardAdd },
    { path: '**', redirectTo: '/books-list' }
];
