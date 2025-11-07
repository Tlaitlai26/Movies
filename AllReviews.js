import React, { useEffect, useState } from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ReviewsList from '../components/ReviewList';
import { getAllReviews, getUserReviews, deleteReview } from '../services/api';

const AllReviews = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' or 'my'

  useEffect(() => {
    fetchReviews();
  }, [filter, currentUser]);

  const fetchReviews = async () => {
    try {
      let data;
      if (filter === 'my' && currentUser) {
        data = await getUserReviews(currentUser.uid);
      } else {
        data = await getAllReviews();
      }
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setError('Failed to load reviews');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await deleteReview(reviewId);
      setSuccess('Review deleted successfully!');
      setError('');
      fetchReviews();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to delete review. Please try again.');
      setSuccess('');
      console.error('Error deleting review:', error);
    }
  };

  return (
    <Container className="my-5 cinema-home">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>All Reviews</h1>
        <Button 
          variant="primary"
          onClick={() => navigate('/add-review')}
        >
          + Write Review
        </Button>
      </div>

      {/* Filter Buttons */}
      {currentUser && (
        <div className="mb-4">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline-primary'}
            className="me-2"
            onClick={() => setFilter('all')}
          >
            All Reviews
          </Button>
          <Button
            variant={filter === 'my' ? 'primary' : 'outline-primary'}
            onClick={() => setFilter('my')}
          >
            My Reviews
          </Button>
        </div>
      )}

      {success && <Alert variant="success">{success}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <ReviewsList
        reviews={reviews}
        onDelete={handleDeleteReview}
        showActions={true}
        emptyMessage={
          filter === 'my' 
            ? "You haven't written any reviews yet." 
            : "No reviews yet. Be the first to write one!"
        }
      />
    </Container>
  );
};

export default AllReviews;