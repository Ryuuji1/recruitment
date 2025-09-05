# Job Recruitment Platform

A comprehensive and responsive website designed to connect job seekers with potential employers. Built with HTML, CSS, and JavaScript for maximum flexibility and customization, optimized for mobile devices.

## Features

### Core Functionality
- **Landing Page**: Compelling hero section with gradient background and call-to-action
- **User Registration**: Modal-based sign-up form with CV upload and contact preferences
- **Job Listings**: Placeholder job postings with company, location, and description
- **Process Overview**: 7-step guide including personalized resume/cover letter submission and email confirmation
- **FAQ Section**: Expandable questions and answers
- **Video Resources**: YouTube placeholders for employment preparation content
- **About Us**: Company information, mission, and team details
- **Contact Form**: Email submission for user inquiries
- **Data Privacy**: Dedicated page with privacy policy information

### Technical Features
- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops
- **Modal Interactions**: Sign-up form appears in a popup when CTA is clicked
- **Form Validation**: Client-side validation for all user inputs
- **Navigation**: Responsive header menu with mobile hamburger
- **SEO Optimized**: Meta tags, semantic HTML, and accessibility considerations
- **Security**: Form validation and data handling best practices

### Payment Integration
- **Donation Feature**: Placeholder for G-Cash payment processing
- **Subscription Model**: Framework for premium features (not fully implemented)

### Data Storage
- **Google Drive API**: Placeholder for secure CV storage (requires API setup)
- **Form Handling**: Client-side processing with backend integration points

## File Structure

```
recruitment/
├── index.html          # Landing page
├── process.html        # Our Process page
├── faq.html           # FAQ page
├── videos.html        # Video Resources page
├── jobs.html          # Job Listings page
├── about.html         # About Us page
├── contact.html       # Contact Us page
├── privacy.html       # Data Privacy page
├── styles.css         # Main stylesheet
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Responsive design, gradients, and animations
- **JavaScript (ES6+)**: DOM manipulation, event handling, and form processing
- **Google Drive API**: Planned for file storage (requires setup)
- **G-Cash API**: Planned for payment processing (requires setup)

## Setup Instructions

### Local Development

1. **Clone or Download**: Ensure all files are in the same directory
2. **Start Local Server**:
   ```bash
   python3 -m http.server 8000
   ```
3. **Access Website**: Open http://localhost:8000 in your browser

### Production Deployment

1. **Web Server**: Upload files to any web server (Apache, Nginx, etc.)
2. **HTTPS**: Ensure SSL certificate is installed for security
3. **API Setup**: Configure Google Drive and G-Cash APIs for full functionality

## Usage

### For Job Seekers
1. Visit the landing page
2. Click "Sign Up Now" to open the registration modal
3. Fill out the form with personal details and upload CV
4. Select preferred contact method
5. Submit to register (currently simulated with email confirmation message)
6. Review the 7-step process including personalized application submission
7. Receive simulated email confirmation after application submission
8. Close modal to access video resources for interview preparation tips
9. Explore job listings and resources

### Navigation
- Use the header menu to navigate between pages
- Mobile users can access the hamburger menu
- All forms include validation and user feedback

## API Integration Notes

### Google Drive API
- **Purpose**: Secure storage of uploaded CVs
- **Setup Required**:
  1. Create Google Cloud Project
  2. Enable Drive API
  3. Configure OAuth 2.0 credentials
  4. Update script.js with API keys
- **Current Status**: Placeholder implementation

### G-Cash Payment
- **Purpose**: Process donations and subscriptions
- **Setup Required**:
  1. Register with G-Cash developer program
  2. Obtain API credentials
  3. Implement payment flow in script.js
- **Current Status**: Alert-based placeholder

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Backend server for data processing
- [ ] User authentication system
- [ ] Database integration for job listings
- [ ] Real-time chat support
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Analytics integration
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source. Please check individual licenses for any third-party components.

## Contact

For questions or support, use the contact form on the website or reach out to the development team.