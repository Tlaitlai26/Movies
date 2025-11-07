import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import EditReview from '../components/EditReview';
import { getUserReviews } from '../services/api';

const EditReviewPage = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    fetchReview();
  }, [id, currentUser, navigate]);

  const fetchReview = async () => {
    try {
      const reviews = await getUserReviews(currentUser.uid);
      const foundReview = reviews.find(r => r.id === id);
      
      if (!foundReview) {
        setError('Review not found or you do not have permission to edit it');
        return;
      }

      setReview(foundReview);
    } catch (error) {
      console.error('Error fetching review:', error);
      setError('Failed to load review');
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    navigate('/all-reviews');
  };

  const handleCancel = () => {
    navigate('/all-reviews');
  };

  if (!currentUser) {
    return null;
  }

  if (loading) {
    return (
      <Container className="my-5">
        <p>Loading review...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (!review) {
    return (
      <Container className="my-5">
        <Alert variant="warning">Review not found</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h1 className="mb-4">Edit Review</h1>

      <Row>
        <Col md={4}>
          <Card className="mb-4">
            {review.moviePoster ? (
              <Card.Img
                variant="top"
                src={`https://image.tmdb.org/t/p/w500${review.moviePoster}`}
                alt={review.movieTitle}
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
              <Card.Title>{review.movieTitle}</Card.Title>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <EditReview
            review={review}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default EditReviewPage;