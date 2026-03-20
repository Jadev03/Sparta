# Frontend Integration Guide - Friend Service

## Overview

This guide explains how the frontend connects to the Friend Service API backend.

## Setup

### 1. Environment Variables

Create a `.env` file in the `sparta/front-end` directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8081
VITE_GATEWAY_URL=http://localhost:8000
```

**Note**: 
- Use `VITE_GATEWAY_URL` if you have an API Gateway (recommended)
- Use `VITE_API_BASE_URL` for direct service access
- The service will automatically use the gateway if port 8000 is detected

### 2. User ID Storage

The user ID is stored in `localStorage` after successful login:

```javascript
// After login, stored automatically
localStorage.setItem('userId', '550e8400-e29b-41d4-a716-446655440000')
localStorage.setItem('token', 'jwt-token-here')
```

## API Service

### Location
`src/services/friendService.js`

### Usage

```javascript
import friendService from '../services/friendService'

// Get current friends
const friends = await friendService.getCurrentFriends()

// Add a friend
await friendService.addFriend(friendId)

// Accept friend request
await friendService.acceptFriendRequest(friendId)

// Search friends
const results = await friendService.searchFriends('jane')
```

## Friend Component

### Location
`src/user/Friend/Friend.jsx`

### Features

1. **Automatic Data Loading**: Loads friends, sent requests, and received requests on mount
2. **Real-time Updates**: Reloads data after each action (accept, reject, cancel, remove)
3. **Search Functionality**: Searches friends by name, username, or email
4. **Error Handling**: Shows error messages and retry options
5. **Loading States**: Shows loading spinner while fetching data

### Component Structure

```jsx
<Friend>
  ├── Search Bar (only for friends tab)
  ├── Tabs (Friends / Requests)
  └── Friend Cards
      ├── Accept/Decline (for incoming requests)
      ├── Cancel (for outgoing requests)
      └── Unfriend (for current friends)
```

## Data Flow

### 1. Initial Load
```
Component Mount → loadFriendsData()
  ├── getCurrentFriends()
  ├── getSentRequests()
  └── getReceivedRequests()
```

### 2. User Actions
```
User Action → API Call → Success → Reload Data → Update UI
```

### 3. Search
```
User Types → Debounce (300ms) → searchFriends() → Update Results
```

## API Methods

### Available Methods

| Method | Description | Returns |
|--------|-------------|---------|
| `getCurrentFriends()` | Get all current friends | `Array<User>` |
| `getSentRequests()` | Get sent friend requests | `Array<User>` |
| `getReceivedRequests()` | Get received friend requests | `Array<User>` |
| `addFriend(friendId)` | Add friend or send request | `Object` |
| `acceptFriendRequest(friendId)` | Accept incoming request | `Object` |
| `rejectFriendRequest(friendId)` | Reject incoming request | `Object` |
| `cancelSentRequest(friendId)` | Cancel sent request | `Object` |
| `removeFriend(friendId)` | Remove friend (unfriend) | `Object` |
| `searchFriends(query)` | Search friends | `Array<User>` |
| `getBlockedFriends()` | Get blocked friends | `Array<User>` |
| `blockFriend(friendId)` | Block a friend | `Object` |
| `unblockFriend(friendId)` | Unblock a friend | `Object` |

## User Object Structure

```typescript
interface User {
  id: string              // UUID
  email: string
  firstname: string | null
  lastname: string | null
  username: string | null
  status?: 'friend' | 'request-incoming' | 'request-outgoing'
}
```

## Error Handling

The service handles errors gracefully:

1. **Network Errors**: Shows error message with retry option
2. **Authentication Errors**: Redirects to login (if token invalid)
3. **Validation Errors**: Shows specific error messages
4. **Non-blocking Errors**: Shows warning but allows continued use

## Testing

### Manual Testing

1. **Login**: Ensure userId is stored in localStorage
2. **Load Friends**: Check if friends list loads correctly
3. **Add Friend**: Test adding a friend
4. **Accept Request**: Test accepting a friend request
5. **Search**: Test searching friends

### Check localStorage

```javascript
// In browser console
console.log('User ID:', localStorage.getItem('userId'))
console.log('Token:', localStorage.getItem('token'))
```

## Troubleshooting

### Issue: "User ID not found"

**Solution**: Ensure login stores userId:
```javascript
// In Login.jsx, after successful login
if (data.user && data.user.id) {
  localStorage.setItem('userId', data.user.id)
}
```

### Issue: CORS Errors

**Solution**: Ensure backend CORS is configured to allow frontend origin:
```java
// In Spring Boot SecurityConfig
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
    // ... other CORS settings
}
```

### Issue: 401 Unauthorized

**Solution**: 
1. Check if token is stored: `localStorage.getItem('token')`
2. Check if token is valid (not expired)
3. Ensure token is sent in Authorization header

### Issue: API Not Found (404)

**Solution**:
1. Check API base URL in `.env` file
2. Verify backend service is running on port 8081
3. Check if using gateway (port 8000) or direct service

## API Endpoints Reference

See `UserService/API_DOCUMENTATION.md` for complete API documentation.

## Next Steps

1. **Add Toast Notifications**: Replace `alert()` with toast notifications
2. **Add Loading States**: Show loading indicators for individual actions
3. **Add Pagination**: For large friend lists
4. **Add Real-time Updates**: Use WebSockets for real-time friend updates
5. **Add Friend Suggestions**: Implement friend discovery feature

## Notes

- All API calls are authenticated using JWT token from localStorage
- User ID is required for all friend operations
- Search is only available for current friends (not requests)
- All actions trigger a data reload to ensure consistency

