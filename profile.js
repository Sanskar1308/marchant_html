// Profile form handling
document.addEventListener('DOMContentLoaded', function() {
    const profileForm = document.getElementById('profileForm');
    
    // Handle form submission
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(profileForm);
        const profileData = {
            merchantName: formData.get('merchantName'),
            merchantId: formData.get('merchantId'),
            contactNumber: formData.get('contactNumber'),
            businessName: formData.get('businessName'),
            businessAddress: formData.get('businessAddress')
        };
        
        // Simulate API call
        updateProfile(profileData);
    });
    
    // Validate phone number format
    const contactNumber = document.getElementById('contactNumber');
    contactNumber.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (!value.startsWith('234')) {
                value = '234' + value;
            }
            value = '+' + value;
        }
        e.target.value = value;
    });
});

// Update profile function
function updateProfile(profileData) {
    // Show loading state
    const updateBtn = document.querySelector('.btn-update');
    const originalText = updateBtn.innerHTML;
    updateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    updateBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        updateBtn.innerHTML = originalText;
        updateBtn.disabled = false;
        
        // Show success message
        showNotification('Profile updated successfully!', 'success');
        
        // Update local storage (for demo purposes)
        localStorage.setItem('merchantProfile', JSON.stringify(profileData));
        
    }, 1500);
}

// Load saved profile data
function loadProfile() {
    const savedProfile = localStorage.getItem('merchantProfile');
    if (savedProfile) {
        const profileData = JSON.parse(savedProfile);
        
        // Populate form fields
        document.getElementById('merchantName').value = profileData.merchantName || 'Test Merchant';
        document.getElementById('contactNumber').value = profileData.contactNumber || '+234567890';
        document.getElementById('businessName').value = profileData.businessName || 'Test Business';
        document.getElementById('businessAddress').value = profileData.businessAddress || 'Test Address';
    }
}

// Show notification function (reused from main script)
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#6c757d'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
        z-index: 1001;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Load profile data on page load
document.addEventListener('DOMContentLoaded', loadProfile);