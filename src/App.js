import React, { useState } from 'react';
import { Star, Search, Plus, X, Film } from 'lucide-react';

// MovieCard Component
const MovieCard = ({ movie }) => {
  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  };

  const imageStyle = {
    width: '100%',
    height: '350px',
    objectFit: 'cover',
    backgroundColor: '#e5e7eb'
  };

  const contentStyle = {
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  };

  const titleStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '10px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  };

  const descriptionStyle = {
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: '1.5',
    marginBottom: '15px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    flex: 1
  };

  const ratingContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: 'auto'
  };

  const ratingStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#f59e0b'
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        ...cardStyle,
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 8px 25px rgba(0, 0, 0, 0.15)' : '0 4px 15px rgba(0, 0, 0, 0.1)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={movie.posterURL} alt={movie.title} style={imageStyle} />
      <div style={contentStyle}>
        <h3 style={titleStyle}>{movie.title}</h3>
        <p style={descriptionStyle}>{movie.description}</p>
        <div style={ratingContainerStyle}>
          <Star size={18} fill="#f59e0b" color="#f59e0b" />
          <span style={ratingStyle}>{movie.rating}/10</span>
        </div>
      </div>
    </div>
  );
};

// Filter Component
const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  const filterContainerStyle = {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    marginBottom: '30px'
  };

  const filterGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  };

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const inputStyle = {
    padding: '12px 15px',
    fontSize: '15px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s ease'
  };

  return (
    <div style={filterContainerStyle}>
      <div style={filterGridStyle}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>
            <Search size={18} />
            Search by Title
          </label>
          <input
            type="text"
            placeholder="Enter movie title..."
            value={titleFilter}
            onChange={(e) => onTitleChange(e.target.value)}
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>
            <Star size={18} />
            Minimum Rating
          </label>
          <input
            type="number"
            placeholder="0 - 10"
            min="0"
            max="10"
            step="0.1"
            value={ratingFilter}
            onChange={(e) => onRatingChange(e.target.value)}
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>
      </div>
    </div>
  );
};

// MovieList Component
const MovieList = ({ movies }) => {
  const listStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px'
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#9ca3af',
    gridColumn: '1 / -1'
  };

  if (movies.length === 0) {
    return (
      <div style={emptyStateStyle}>
        <Film size={64} style={{ margin: '0 auto 20px', opacity: 0.5 }} />
        <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>No movies found</h3>
        <p>Try adjusting your filters or add a new movie!</p>
      </div>
    );
  }

  return (
    <div style={listStyle}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

// AddMovieForm Component
const AddMovieForm = ({ onAddMovie, onClose }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleSubmit = () => {
    if (newMovie.title && newMovie.description && newMovie.posterURL && newMovie.rating) {
      onAddMovie({
        ...newMovie,
        rating: parseFloat(newMovie.rating),
        id: Date.now()
      });
      setNewMovie({ title: '', description: '', posterURL: '', rating: '' });
      onClose();
    }
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
  };

  const modalStyle = {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '30px',
    maxWidth: '500px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative'
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    transition: 'background-color 0.3s ease'
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '20px'
  };

  const inputGroupStyle = {
    marginBottom: '20px'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '8px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    fontSize: '15px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'inherit'
  };

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s ease'
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <button 
          style={closeButtonStyle}
          onClick={onClose}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          <X size={24} color="#6b7280" />
        </button>

        <h2 style={titleStyle}>Add New Movie</h2>

        <div>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Title *</label>
            <input
              type="text"
              placeholder="Enter movie title"
              value={newMovie.title}
              onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Description *</label>
            <textarea
              placeholder="Enter movie description"
              value={newMovie.description}
              onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
              style={textareaStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Poster URL *</label>
            <input
              type="url"
              placeholder="https://example.com/poster.jpg"
              value={newMovie.posterURL}
              onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Rating (0-10) *</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              placeholder="8.5"
              value={newMovie.rating}
              onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <button 
            onClick={handleSubmit}
            style={buttonStyle}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Add Movie
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Shawshank Redemption",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      posterURL: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
      rating: 9.3
    },
    {
      id: 2,
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      posterURL: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      rating: 8.8
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
      posterURL: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
      rating: 9.0
    },
    {
      id: 4,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=600&fit=crop",
      rating: 8.6
    },
    {
      id: 5,
      title: "Parasite",
      description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
      posterURL: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
      rating: 8.5
    },
    {
      id: 6,
      title: "The Matrix",
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      posterURL: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      rating: 8.7
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= parseFloat(ratingFilter);
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px 20px'
  };

  const contentStyle = {
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const headerStyle = {
    textAlign: 'center',
    color: 'white',
    marginBottom: '30px'
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
  };

  const subtitleStyle = {
    fontSize: '18px',
    opacity: 0.9,
    marginBottom: '20px'
  };

  const addButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.2s ease'
  };

  const resultCountStyle = {
    color: 'white',
    fontSize: '16px',
    marginBottom: '20px',
    textAlign: 'center',
    opacity: 0.9
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>🎬 Movie Collection</h1>
          <p style={subtitleStyle}>Discover and manage your favorite movies</p>
          <button 
            style={addButtonStyle}
            onClick={() => setShowAddForm(true)}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <Plus size={20} />
            Add New Movie
          </button>
        </div>

        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />

        <div style={resultCountStyle}>
          Showing {filteredMovies.length} of {movies.length} movies
        </div>

        <MovieList movies={filteredMovies} />

        {showAddForm && (
          <AddMovieForm
            onAddMovie={handleAddMovie}
            onClose={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  );
}