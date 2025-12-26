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

Display in HTML (DOM)

Images are displayed as cards in a grid layout
Each card contains:
  Image element showing the waifu image
  Information section displaying tags associated with the image
Cards are responsive and adjust to different screen sizes
Hover effects provide visual feedback

Error Handling

No results found
When no images are found for the searched tag, an error message is displayed: "No images found for this tag"

Invalid input
Empty input validation checks if the search field is empty before making API calls
Shows error message: "Please enter a tag to search"

Failed API call
Network errors and API failures are caught and displayed to the user
Error message format: "Error: [error message]"

Loading message
A loading indicator is shown while fetching data from the API
Text displayed: "Loading..."

Input Validation

Empty field check
The search input is trimmed to remove leading and trailing whitespace
If empty after trimming, an error is shown and the API call is prevented

Invalid characters
The input is URL encoded using encodeURIComponent() before being sent to the API
This prevents issues with special characters in tags

Disable button while loading
The search button is disabled during API calls to prevent multiple simultaneous requests
Button text changes to "Searching..." to indicate processing state

Auto-trim whitespace
Input values are automatically trimmed using the trim() method before processing

Loading State

Loading text is displayed
The loading indicator shows "Loading..." text while fetching data
The indicator is hidden when data is received or an error occurs

Button loading state
The search button is disabled and shows "Searching..." text during API calls
This prevents double-clicks and provides visual feedback

Responsive Design

The website works on:
Desktop computers (1920px and above)
Tablets (768px to 1919px)
Mobile phones (480px to 767px)
Small mobile devices (below 480px)

Media queries adjust:
Grid layout columns based on screen size
Input and button widths for mobile devices
Image card sizes and spacing
Font sizes for better readability

Comments in Code

Function explanations
Five Tagalog comments explain the most important functions:
  handleSearchClick - main search handler function
  fetchWaifuImages - API call function
  displayImages - image display function
  showError - error handling function
  showLoading - loading state function

API call explanations
Code comments explain the purpose of API requests and data processing

DOM manipulation comments
Inline comments clarify DOM element creation and manipulation

File Requirements

The project includes exactly 3 files:
1. index.html - HTML structure and layout
2. style.css - All styling and responsive design
3. script.js - All JavaScript functionality

No inline CSS or JavaScript is used in the HTML file

Code Organization

Functions are used throughout the codebase
No giant monolithic scripts
Separate functions for:
  API calls (fetchWaifuImages)
  DOM manipulation (displayImages, showError, showLoading, hideLoading, hideError, clearGallery)
  Event handling (handleSearchClick)
No code duplication
Each function has a single, clear purpose

UI Requirements

Search bar
Input field for entering tags to search
Placeholder text: "Enter tag to search"
Supports Enter key press to trigger search

Buttons
Search button to initiate image search
Button shows loading state during API calls
Button is disabled during processing

Results container
Gallery container displays images in a responsive grid
Each image is shown in a card with hover effects
Tags are displayed below each image

Error container
Error message container displays validation and API errors
Styled with red background for visibility
Hidden by default, shown when errors occur

Footer with credits
Footer section includes credit to Waifu.im API
Link to the API source website
Styled consistently with the header

API Key Security

No API key required
The Waifu.im API does not require an API key for basic search functionality
All endpoints used in this project are publicly accessible
No authentication is needed for searching images

GitHub Requirements

Create a GitHub repository
Push all code with proper commit messages
Include this README.md file
Provide clear instructions on how to run the project

Demo Video Requirements

The demo video should show:
Website UI and layout
Working API request with search functionality
Input and output demonstration
Error handling scenarios
GitHub repository overview
Code explanation and walkthrough

CSS Requirements

Card layout
Images are displayed in card format with rounded corners and shadows
Each card contains the image and tag information

Grid gallery
Responsive grid layout using CSS Grid
Automatically adjusts columns based on screen size
Gap spacing between cards for clean appearance

Responsive images
Images use object-fit: cover to maintain aspect ratio
Container height is fixed for consistent card sizes
Images scale properly on all devices

Hover effect
Cards have transform and shadow effects on hover
Provides visual feedback when users interact with images

Custom color theme
Consistent color scheme throughout:
  Header and footer: #2c3e50 (dark blue-gray)
  Background: #f5f5f5 (light gray)
  Cards: #ffffff (white)
  Text: #333 (dark gray)
  Error: #e74c3c (red)

Bonus Requirements (Optional)

Saving favorites using localStorage
Not implemented in current version
Can be added to save favorite images locally

Pagination or Load more button
Not implemented in current version
Can be added to load additional images

Animations using CSS transitions
Hover effects on cards use CSS transitions
Smooth transform and shadow animations

Theme changer
Not implemented in current version
Can be added for light/dark mode switching

Sorting or filtering
Not implemented in current version
Can be added to sort images by various criteria

Multiple API calls combined
Current implementation uses single search endpoint
Can be extended to combine search with tags endpoint

References

Waifu.im API Documentation: https://docs.waifu.im/reference/api-reference
Waifu.im Website: https://waifu.im/

