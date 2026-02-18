// Test API connection
fetch('http://localhost:9097/api/recipes?page=1&limit=2')
  .then(response => response.json())
  .then(data => console.log('API Test Success:', data))
  .catch(error => console.error('API Test Error:', error));
