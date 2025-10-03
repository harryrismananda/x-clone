export const formatTimeAgo = (createdAt) => {
    try {
      if(createdAt.length === 13) {
        createdAt = new Date(+createdAt).toISOString()
      }

      const now = new Date();
      const postTime = new Date(createdAt);
      
      // Check if the date is valid
      if (isNaN(postTime.getTime())) {
        return 'Invalid date';
      }
      
      const diffInMs = now - postTime;
      
      // Handle future dates or negative differences
      if (diffInMs < 0) {
        return 'now';
      }
      
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

      if (diffInMinutes < 1) {
        return 'now';
      } else if (diffInMinutes < 60) {
        return `${diffInMinutes}m`;
      } else if (diffInHours < 24) {
        return `${diffInHours}h`;
      } else if (diffInDays < 7) {
        return `${diffInDays}d`;
      } else {
        // For posts older than a week, show the date in Indonesian format
        return postTime.toLocaleDateString('id-ID', { 
          day: 'numeric',
          month: 'short'
        });
      }
    } catch (error) {
      console.log('Error formatting date:', error);
      return 'Invalid date';
    }
  }