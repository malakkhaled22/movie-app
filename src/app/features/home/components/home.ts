import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SearchHeaderComponent } from '../../../shared/components/search-header/search-header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule , SearchHeaderComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  movies = [
    {
      id: 1,
      title: 'Black Widow',
      image: 'https://cdn.marvel.com/content/1x/bb_payoff_dom_online_1-sht_v7_lg.jpg',
      rating: 6.6
    },
    {
      id: 2,
      title: 'Inception',
      image: 'https://m.media-amazon.com/images/I/912AErFSBHL._UF1000,1000_QL80_.jpg',
      rating: 8.8
    },
    {
      id: 3,
      title: 'Interstellar',
      image: 'https://www.warnerbros.it/wp-content/uploads/2024/10/Interstellar_10%C2%B0-Anniversario_Poster-Italia.jpg',
      rating: 8.6
    },
    {
      id: 4,
      title: 'The Dark Knight',
      image: 'https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg',
      rating: 9.1
    },
    {
      id: 5,
      title: 'The Fault In Our Stars',
      image: 'https://m.media-amazon.com/images/M/MV5BYTA4ODg5YWUtYmZiYy00Y2M4LWE0NjEtODE5MzhkYmJmZGEwXkEyXkFqcGc@._V1_.jpg',
      rating: 9.8
    },
    {
      id: 6,
      title: 'Me Before You',
      image: 'https://m.media-amazon.com/images/M/MV5BZTFjMTAzZmYtM2JiNi00ZDlhLWFiMmMtMWMzM2U4NzkxMjE5XkEyXkFqcGc@._V1_.jpg',
      rating: 7.4
    },
    {
      id: 7,
      title: 'Five Feet Apart',
      image: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Five_Feet_Apart_%282019_poster%29.png/250px-Five_Feet_Apart_%282019_poster%29.png',
      rating: 7.2
    },
    {
      id: 8,
      title: 'Midnight Sun',
      image: 'https://translate.google.com/website?sl=en&tl=ar&hl=ar&client=srp&u=https://upload.wikimedia.org/wikipedia/en/6/65/Midnight_Sun_2017.jpg',
      rating: 6.7
    },
    {
      id: 9,
      title: 'The Shallows',
      image: 'https://m.media-amazon.com/images/I/71MKM3JltmL.jpg',
      rating: 6.3
    },
    {
      id: 10,
      title: 'My Fault: London',
      image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQGsQNTxcb139lhxxEfIc_4vz3PMCBOdMBoR7bOWppXKS2ttUw-',
      rating: 6.2
    },
    {
      id: 11,
      title: 'Oppenhiemer',
      image: 'https://upload.wikimedia.org/wikipedia/ar/d/d9/%D8%A3%D9%88%D8%A8%D9%86%D9%87%D8%A7%D9%8A%D9%85%D8%B1%28%D9%81%D9%8A%D9%84%D9%85%29.jpg',
      rating: 8.3
    },
    {
      id: 12,
      title: 'My Fault',
      image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRB4XEKlBwWl4bNkU9wyNtNyLPxiPiZJqCr00_PLvMriwc6ULhm',
      rating: 5.2
    },
    {
      id: 14,
      title: 'A Quite Place',
      image: 'https://upload.wikimedia.org/wikipedia/ar/7/7b/%D9%85%D9%84%D8%B5%D9%82_%D9%81%D9%8A%D9%84%D9%85_%D9%85%D9%83%D8%A7%D9%86_%D9%87%D8%A7%D8%AF%D8%A62018.jpeg',
      rating: 7.5
    },
    {
      id: 15,
      title: 'Stranger Things',
      image: 'https://m.media-amazon.com/images/I/91vrLSu4sML._UF1000,1000_QL80_.jpg',
      rating: 9.7
    }
  ];
  filteredMovies = [...this.movies];

  onSearch(term: string) {
    const lowerTerm = term.toLowerCase();
    this.filteredMovies = this.movies.filter(movie =>
      movie.title.toLowerCase().includes(lowerTerm)
    );
  }
}
