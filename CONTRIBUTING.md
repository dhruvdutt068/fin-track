# Contributing to FinTrack

Thank you for your interest in contributing to FinTrack! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/fintrack-backend.git
cd fintrack-backend
```

### 2. Set Up Development Environment

```bash
# Install backend dependencies
go mod download

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

## Development Workflow

### Backend Development

1. **Make your changes** in the appropriate files
2. **Test locally**:
   ```bash
   go run main.go
   ```
3. **Format code**:
   ```bash
   go fmt ./...
   ```
4. **Run linter**:
   ```bash
   go vet ./...
   ```

### Frontend Development

1. **Make your changes** in `frontend/src/`
2. **Test locally**:
   ```bash
   cd frontend
   npm run dev
   ```
3. **Run linter**:
   ```bash
   npm run lint
   ```

## Coding Standards

### Go (Backend)

- Follow standard Go conventions
- Use `gofmt` for formatting
- Write clear, descriptive variable names
- Add comments for complex logic
- Keep functions small and focused
- Handle errors explicitly

**Example:**
```go
// Good
func GetAssets(c *gin.Context) {
    userID, exists := c.Get("userID")
    if !exists {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
        return
    }
    // ... rest of the function
}

// Bad
func getAssets(c *gin.Context) {
    u,e:=c.Get("userID")
    if !e{c.JSON(401,gin.H{"error":"Unauthorized"});return}
    // ... rest of the function
}
```

### JavaScript/React (Frontend)

- Use functional components with hooks
- Follow React best practices
- Use meaningful component and variable names
- Keep components small and reusable
- Use proper prop types

**Example:**
```javascript
// Good
const AssetCard = ({ asset, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure?')) {
      onDelete(asset.id);
    }
  };
  
  return (
    <div className="asset-card">
      <h3>{asset.name}</h3>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

// Bad
const AssetCard = (props) => {
  return <div><h3>{props.asset.name}</h3><button onClick={() => props.onDelete(props.asset.id)}>Delete</button></div>
}
```

### Database

- Use parameterized queries (never string concatenation)
- Add appropriate indexes for frequently queried fields
- Use transactions for multi-step operations
- Document schema changes

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(assets): add support for cryptocurrency tracking

Added new asset type 'crypto' with additional fields for
tracking cryptocurrency investments.

Closes #123
```

```bash
fix(auth): resolve JWT token expiration issue

Fixed bug where tokens were not properly validated after
expiration. Updated middleware to check exp claim.

Fixes #456
```

## Pull Request Process

### 1. Update Your Branch

```bash
git fetch upstream
git rebase upstream/main
```

### 2. Push Your Changes

```bash
git push origin feature/your-feature-name
```

### 3. Create Pull Request

- Go to GitHub and create a pull request
- Fill out the PR template
- Link related issues
- Add screenshots for UI changes

### 4. PR Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings or errors
- [ ] Tests added/updated (if applicable)
- [ ] All tests passing
- [ ] Branch is up to date with main

### 5. Code Review

- Address reviewer feedback
- Make requested changes
- Push updates to the same branch
- Request re-review when ready

## Testing

### Backend Tests

```bash
# Run all tests
go test ./...

# Run tests with coverage
go test -cover ./...

# Run specific package tests
go test ./controllers
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

### Manual Testing

Before submitting a PR, manually test:

1. **Registration**: Create a new user account
2. **Login**: Log in with the new account
3. **Create Asset**: Add a new asset
4. **Update Asset**: Edit the asset
5. **Delete Asset**: Remove the asset
6. **Logout**: Log out and verify token is cleared

## Feature Requests

### Before Submitting

- Check if the feature already exists
- Search existing issues and PRs
- Consider if it fits the project scope

### Submitting a Feature Request

1. Open a new issue
2. Use the "Feature Request" template
3. Provide clear description and use cases
4. Add mockups or examples if applicable

## Bug Reports

### Before Submitting

- Check if the bug is already reported
- Try to reproduce on the latest version
- Gather relevant information

### Submitting a Bug Report

1. Open a new issue
2. Use the "Bug Report" template
3. Include:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots/logs
   - Environment details

## Project Structure

Understanding the project structure helps with contributions:

```
fintrack-backend/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Middleware functions
├── models/          # Data models
├── routes/          # Route definitions
├── services/        # Business logic
├── utils/           # Utility functions
└── frontend/        # React frontend
    ├── src/
    │   ├── pages/       # Page components
    │   ├── components/  # Reusable components
    │   └── api.js       # API client
```

## Areas for Contribution

### High Priority

- [ ] Unit tests for controllers
- [ ] Integration tests for API endpoints
- [ ] Input validation improvements
- [ ] Error handling enhancements
- [ ] Real-time price updates
- [ ] Portfolio analytics

### Medium Priority

- [ ] Dark mode support
- [ ] Export data functionality
- [ ] Transaction history
- [ ] Multi-currency support
- [ ] Mobile responsive improvements

### Low Priority

- [ ] Email notifications
- [ ] Social login integration
- [ ] Advanced charting
- [ ] Mobile app

## Questions?

- Open an issue with the "Question" label
- Check existing documentation
- Review closed issues for similar questions

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to FinTrack! 🎉
