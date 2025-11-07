import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPopularMovies } from '../services/api';


const Home = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  const fetchPopularMovies = async () => {
    try {
      setIsLoading(true);
      const data = await getPopularMovies();
      setMovies(data.results?.slice(0, 6) || []);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const MovieSkeleton = () => {
    return React.createElement(
      'div',
      { className: 'movie-skeleton' },
      [
        React.createElement('div', { className: 'skeleton-poster', key: 'poster' }),
        React.createElement('div', { className: 'skeleton-title', key: 'title' }),
        React.createElement('div', { className: 'skeleton-meta', key: 'meta' })
      ]
    );
  };

  const createHeader = () => {
    return React.createElement(
      'header',
      { className: 'cinema-header' },
      React.createElement(
        'div',
        { className: 'header-overlay' },
        React.createElement(
          'div',
          { className: 'header-content' },
          [
            React.createElement(
              'h1',
              { className: 'cinema-title', key: 'title' },
              [
                React.createElement('span', { className: 'title-main', key: 'main' }, 'FilmVerse'),
                React.createElement('span', { className: 'title-sub', key: 'sub' }, 'Where Stories Unfold')
              ]
            ),
            React.createElement(
              'p',
              { className: 'header-description', key: 'desc' },
              'Dive into the world of cinema. Share your perspective, discover hidden gems, and connect with fellow movie enthusiasts.'
            ),
            React.createElement(
              'div',
              { className: 'header-actions', key: 'actions' },
              [
                React.createElement(
                  'button',
                  {
                    className: 'btn-primary',
                    key: 'primary',
                    onClick: () => navigate('/all-reviews')
                  },
                  'Explore Reviews'
                ),
                React.createElement(
                  'button',
                  {
                    className: 'btn-secondary',
                    key: 'secondary',
                    onClick: () => navigate('/add-review')
                  },
                  'Share Your Voice'
                )
              ]
            )
          ]
        )
      )
    );
  };

  const createTrendingSection = () => {
    const sectionHeader = React.createElement(
      'div',
      { className: 'section-header' },
      [
        React.createElement('h2', { className: 'section-title', key: 'title' }, 'Trending Now'),
        React.createElement('span', { className: 'section-divider', key: 'divider' }),
        React.createElement(
          'button',
          {
            className: 'view-all-btn',
            key: 'view-all',
            onClick: () => navigate('/all-reviews')
          },
          'Discover More →'
        )
      ]
    );

    let movieContent;
    if (isLoading) {
      movieContent = Array.from({ length: 6 }).map((_, index) =>
        React.createElement(MovieSkeleton, { key: index })
      );
    } else {
      movieContent = movies.map(movie => createMovieCard(movie));
    }

    const moviesGrid = React.createElement(
      'div',
      { className: 'movies-grid' },
      movieContent
    );

    return React.createElement(
      'section',
      { className: 'trending-section' },
      [sectionHeader, moviesGrid]
    );
  };

  const createMovieCard = (movie) => {
    const posterContent = movie.poster_path 
      ? React.createElement('img', {
          src: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
          alt: movie.title,
          className: 'movie-poster',
          loading: 'lazy'
        })
      : React.createElement(
          'div',
          { className: 'poster-placeholder' },
          [
            React.createElement('span', { className: 'placeholder-icon', key: 'icon' }, '🎬'),
            React.createElement('span', { key: 'text' }, 'No Image')
          ]
        );

    const posterContainer = React.createElement(
      'div',
      { className: 'movie-poster-container' },
      [
        posterContent,
        React.createElement(
          'div',
          { className: 'movie-overlay' },
          React.createElement(
            'button',
            { className: 'review-btn' },
            'Write Review'
          )
        )
      ]
    );

    const movieInfo = React.createElement(
      'div',
      { className: 'movie-info' },
      [
        React.createElement('h3', { className: 'movie-title', key: 'title' }, movie.title),
        React.createElement(
          'div',
          { className: 'movie-meta', key: 'meta' },
          [
            React.createElement(
              'span',
              { className: 'movie-year', key: 'year' },
              movie.release_date ? movie.release_date.substring(0, 4) : 'TBA'
            ),
            React.createElement(
              'div',
              { className: 'rating', key: 'rating' },
              [
                React.createElement('span', { className: 'rating-icon', key: 'icon' }, '★'),
                React.createElement(
                  'span',
                  { className: 'rating-value', key: 'value' },
                  movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'
                )
              ]
            )
          ]
        )
      ]
    );

    return React.createElement(
      'article',
      {
        className: 'movie-card',
        key: movie.id,
        onClick: () => navigate(`/add-review?movieId=${movie.id}`)
      },
      [posterContainer, movieInfo]
    );
  };

  const createFeaturesSection = () => {
    const features = [
      {
        icon: '🔍',
        title: 'Curated Discovery',
        description: 'Explore handpicked collections and algorithmic recommendations tailored to your taste'
      },
      {
        icon: '💬',
        title: 'Authentic Voices',
        description: 'Join thoughtful discussions and share your unique perspective on cinematic art'
      },
      {
        icon: '📊',
        title: 'Smart Insights',
        description: 'Detailed analytics and community ratings help you make informed viewing choices'
      }
    ];

    const featureItems = features.map((feature, index) =>
      React.createElement(
        'div',
        { className: 'feature-item', key: index },
        [
          React.createElement('div', { className: 'feature-icon', key: 'icon' }, feature.icon),
          React.createElement('h3', { key: 'title' }, feature.title),
          React.createElement('p', { key: 'desc' }, feature.description)
        ]
      )
    );

    const featuresContainer = React.createElement(
      'div',
      { className: 'features-container' },
      featureItems
    );

    return React.createElement(
      'section',
      { className: 'features-showcase' },
      featuresContainer
    );
  };

  return React.createElement(
    'div',
    { className: 'cinema-home' },
    [
      createHeader(),
      createTrendingSection(),
      createFeaturesSection()
    ]
  );
};

export default Home;