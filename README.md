# Friend Status App

This is a simple web application that allows users to check the status of a specific friend regarding whether they have found a fucked. The application also includes a feature for users to subscribe to email notifications when the status changes.

## Features

- Displays a "Yes/No" status indicating if the friend has found a fucked.
- Email subscription feature for notifications on status changes.

## Project Structure

```
friend-status-app
├── src
│   ├── index.html          # Main HTML page
│   ├── styles              # CSS styles
│   │   └── style.css
│   ├── scripts             # JavaScript files
│   │   ├── app.js          # Frontend logic
│   │   └── api.js          # API interaction
│   └── assets              # Static assets
│       └── fonts
├── server                  # Backend server
│   ├── server.js           # Entry point for the server
│   ├── routes              # API routes
│   │   ├── status.js       # Status routes
│   │   └── subscribe.js     # Subscription routes
│   ├── models              # Database models
│   │   ├── User.js         # User model
│   │   └── Status.js       # Status model
│   ├── controllers         # Request handling logic
│   │   ├── statusController.js  # Status logic
│   │   └── subscriptionController.js  # Subscription logic
│   └── middleware          # Middleware functions
│       └── auth.js         # Authentication middleware
├── database                # Database setup
│   └── schema.sql          # SQL schema
├── package.json            # NPM configuration
└── README.md               # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd friend-status-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database using the schema provided in `database/schema.sql`.

4. Start the server:
   ```
   node server/server.js
   ```

5. Open `src/index.html` in your browser to view the application.

## Usage

- The main page will display the current status of your friend.
- You can subscribe to receive email notifications when the status changes by entering your email in the subscription form.

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes.