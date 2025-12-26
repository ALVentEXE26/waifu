Waifu Gallery

A simple website that displays images from the Waifu.im API. Users can search for images using tags.

How to Run the Project

1. Download or clone this repository
2. Make sure index.html, style.css, and script.js are in the same directory
3. Open index.html in your web browser

Base URL

https://api.waifu.im/

Endpoints

1. /search - Search for images by tags
   Method: GET
   Description: Retrieves images based on included or excluded tags

2. /tags - Get list of available tags
   Method: GET
   Description: Returns all available tags that can be used for searching

3. /fav - Manage favorite images
   Method: GET, POST, DELETE
   Description: View, add, or remove favorite images (requires authentication)

Required Parameters

included_tags (array of strings)
Optional query parameter for the /search endpoint
Specifies tags that must be present in the images
Example: included_tags=maid or included_tags=["maid","cat_ears"]

excluded_tags (array of strings)
Optional query parameter for the /search endpoint
Specifies tags that should not be present in the images
Example: excluded_tags=nsfw

is_nsfw (string)
Optional query parameter
Values: "true", "false", or "null"
Controls whether to include NSFW content

Authentication

None required for basic search functionality
The /search and /tags endpoints do not require authentication
The /fav endpoints require Bearer token authentication for managing favorites

Sample JSON Response

{
  "images": [
    {
      "image_id": 12345,
      "signature": "abc123",
      "extension": "jpg",
      "favorites": 100,
      "dominant_color": "#ff6b9d",
      "source": "Pixiv#123456",
      "uploaded_at": "2023-01-01T00:00:00Z",
      "is_nsfw": false,
      "width": 1920,
      "height": 1080,
      "url": "https://cdn.waifu.im/12345.jpg",
      "preview_url": "https://cdn.waifu.im/preview/12345.jpg",
      "tags": [
        {
          "tag_id": 1,
          "name": "maid",
          "description": "Maid outfit",
          "is_nsfw": false
        }
      ]
    }
  ]
}

Fetch the Data (JavaScript)

The project uses fetch() with async/await pattern through promises:

fetch('https://api.waifu.im/search?included_tags=maid')
  .then(function(response) {
    if (!response.ok) {
      throw new Error('Failed to fetch images');
    }
    return response.json();
  })
  .then(function(data) {
    console.log(data);
  })
  .catch(function(error) {
    console.error('Error:', error);
  });


References

Waifu.im API Documentation: https://docs.waifu.im/reference/api-reference
Waifu.im Website: https://waifu.im/

Screenshot
<img width="1336" height="944" alt="image" src="https://github.com/user-attachments/assets/aabab6ab-5270-4d00-bc0a-6131be76f907" />


