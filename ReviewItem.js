 import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ReviewItem = ({ review, onDelete, showActions = true }) => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const isOwner = currentUser && currentUser.uid === review.userId;

  return (
    <Card className="review-card mb-3 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div className="flex-grow-1">
            <div className="d-flex align-items-center mb-2">
              <h5 className="mb-0 me-3">{review.userName}</h5>
              <div className="star-rating">
                {renderStars(review.rating)}
              </div>
            </div>
            
            {review.movieTitle && (
              <h6 
                className="text-primary mb-2" 
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/movie/${review.movieId}`)}
              >
                {review.movieTitle}
              </h6>
            )}
            
            <Card.Text className="mt-2">{review.reviewText}</Card.Text>
            
            <small className="text-muted">
              {review.createdAt && 
                new Date(review.createdAt.seconds * 1000).toLocaleDateString()}
            </small>
          </div>

          {review.moviePoster && (
            <img
              src={`https://image.tmdb.org/t/p/w200${review.moviePoster}`}
              alt={review.movieTitle}
              className="ms-3 rounded"
              style={{ width: '80px', height: '120px', objectFit: 'cover' }}
            />
          )}
        </div>

        {showActions && isOwner && (
          <div className="mt-3 d-flex gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => navigate(`/edit-review/${review.id}`)}
            >
              Edit
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => onDelete(review.id)}
            >
              Delete
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ReviewItem;