import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Form, Card, Button } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AddReview from '../components/AddReview';
import { getMovieDetails, searchMovies } from '../services/api';

const AddReviewPage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [movie, setMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    const movieId = searchParams.get('movieId');
    if (movieId) {
      fetchMovie(movieId);
    }
  }, [currentUser, navigate, searchParams]);

  const fetchMovie = async (movieId) => {
    try {
      const data = await getMovieDetails(movieId);
      setMovie(data);
    } catch (error) {
      console.error('Error fetching movie:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setIsSearching(true);
      const data = await searchMovies(searchQuery);
      setSearchResults(data.results || []);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectMovie = (selectedMovie) => {
    setMovie(selectedMovie);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleReviewSuccess = () => {
    navigate('/all-reviews');
  };

  if (!currentUser) {
    return null;
  }

  return (
    <Container className="my-5 cinema-home">
      <h1 className="mb-4">Write a Review</h1>

      {!movie ? (
        <div>
          <Alert variant="info">
            Search for a movie to review
          </Alert>

          {/* Search Form */}
          <Form onSubmit={handleSearch} className="mb-4">
            <Form.Group>
              <Form.Control
                type="text"
                size="lg"
                placeholder="Search for a movie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Form.Group>
            <Button 
              type="submit" 
              variant="primary" 
              className="mt-2"
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </Form>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div>
              <h5 className="mb-3">Search Results</h5>
              <Row>
                {searchResults.map((result) => (
                  <Col md={3} sm={6} key={result.id} className="mb-3">
                    <Card 
                      className="movie-card shadow-sm h-100"
                      onClick={() => handleSelectMovie(result)}
                    >
                      {result.poster_path ? (
                        <Card.Img
                          variant="top"
                          src={`https://image.tmdb.org/t/p/w500${result.poster_path}`}
                          alt={result.title}
                          style={{ height: '300px', objectFit: 'cover' }}
                        />
                      ) : (
                        <div 
                          className="bg-secondary d-flex align-items-center justify-content-center text-white"
                          style={{ height: '300px' }}
                        >
                          No Image
                        </div>
                      )}
                      <Card.Body>
                        <Card.Title className="small">{result.title}</Card.Title>
                        <Card.Text className="text-muted small">
                          {result.release_date?.substring(0, 4) || 'N/A'}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          )}
        </div>
      ) : (
        <Row>
          <Col md={4}>
            <Card className="mb-4">
              {movie.poster_path ? (
                <Card.Img
                  variant="top"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              ) : (
                <div 
                  className="bg-secondary d-flex align-items-center justify-content-center text-white"
                  style={{ height: '400px' }}
                >
                  No Image
                </div>
              )}
              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>
                <Card.Text className="text-muted small">
                  {movie.release_date?.substring(0, 4) || 'N/A'}
                </Card.Text>
                <Button 
                  variant="outline-secondary" 
                  size="sm"
                  onClick={() => setMovie(null)}
                >
                  Choose Different Movie
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={8}>
            <AddReview 
              movie={movie} 
              onSuccess={handleReviewSuccess}
            />
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default AddReviewPage;