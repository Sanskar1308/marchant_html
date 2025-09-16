// Sample data for complaints
let complaints = [
    {
        id: 'MCM-001',
        date: '2024-01-15',
        category: 'Payment',
        deviceOrder: 'DEV-12345',
        priority: 'High',
        status: 'Pending',
        description: 'Payment processing issue with terminal'
    },
    {
        id: 'MCM-002',
        date: '2024-01-14',
        category: 'Device',
        deviceOrder: 'DEV-12346',
        priority: 'Medium',
        status: 'In Progress',
        description: 'Device connectivity problems'
    },
    {
        id: 'MCM-003',
        date: '2024-01-13',
        category: 'Service',
        deviceOrder: 'ORD-78901',
        priority: 'Low',
        status: 'Resolved',
        description: 'Customer service inquiry resolved'
    }
];

// DOM elements
const newComplaintBtn = document.getElementById('newComplaintBtn');
const complaintModal = document.getElementById('complaintModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const complaintForm = document.getElementById('complaintForm');
const complaintsTableBody = document.getElementById('complaintsTableBody');

// Stats elements
const totalComplaints = document.getElementById('totalComplaints');
const pendingComplaints = document.getElementById('pendingComplaints');
const progressComplaints = document.getElementById('progressComplaints');
const resolvedComplaints = document.getElementById('resolvedComplaints');

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    renderComplaints();
    setupEventListeners();
});

// Event listeners
function setupEventListeners() {

    // Modal controls
    newComplaintBtn.addEventListener('click', openModal);
    closeModal.addEventListener('click', closeModalHandler);
    cancelBtn.addEventListener('click', closeModalHandler);
    
    // Form submission
    complaintForm.addEventListener('submit', handleFormSubmit);
    
    // Close modal when clicking outside
    complaintModal.addEventListener('click', function(e) {
        if (e.target === complaintModal) {
            closeModalHandler();
        }
    });
}

// Update statistics
function updateStats() {
    const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === 'Pending').length,
        progress: complaints.filter(c => c.status === 'In Progress').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length
    };

    // Animate counter updates
    animateCounter(totalComplaints, stats.total);
    animateCounter(pendingComplaints, stats.pending);
    animateCounter(progressComplaints, stats.progress);
    animateCounter(resolvedComplaints, stats.resolved);
}

// Animate counter
function animateCounter(element, target) {
    const current = parseInt(element.textContent) || 0;
    const increment = target > current ? 1 : -1;
    const duration = 500;
    const steps = Math.abs(target - current);
    const stepDuration = steps > 0 ? duration / steps : 0;

    if (current !== target) {
        setTimeout(() => {
            element.textContent = current + increment;
            animateCounter(element, target);
        }, stepDuration);
    }
}

// Render complaints table
function renderComplaints() {
    if (complaints.length === 0) {
        complaintsTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>No complaints found</p>
                    <small>Click "New Complaint" to create your first complaint</small>
                </td>
            </tr>
        `;
        return;
    }

    complaintsTableBody.innerHTML = complaints.map(complaint => `
        <tr>
            <td><strong>${complaint.id}</strong></td>
            <td>${formatDate(complaint.date)}</td>
            <td>${complaint.category}</td>
            <td>${complaint.deviceOrder}</td>
            <td><span class="priority-${complaint.priority.toLowerCase()}">${complaint.priority}</span></td>
            <td><span class="status-badge status-${complaint.status.toLowerCase().replace(' ', '')}">${complaint.status}</span></td>
        </tr>
    `).join('');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

// Modal functions
function openModal() {
    complaintModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reset form
    complaintForm.reset();
}

function closeModalHandler() {
    complaintModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(complaintForm);
    const newComplaint = {
        id: generateTicketId(),
        date: new Date().toISOString().split('T')[0],
        category: document.getElementById('category').value,
        deviceOrder: document.getElementById('deviceOrder').value,
        priority: document.getElementById('priority').value,
        status: 'Pending',
        description: document.getElementById('description').value
    };

    // Add to complaints array
    complaints.unshift(newComplaint);
    
    // Update UI
    updateStats();
    renderComplaints();
    
    // Close modal
    closeModalHandler();
    
    // Show success message (you can enhance this with a toast notification)
    showNotification('Complaint submitted successfully!', 'success');
}

// Generate ticket ID
function generateTicketId() {
    const prefix = 'MCM';
    const number = String(complaints.length + 1).padStart(3, '0');
    return `${prefix}-${number}`;
}

// Show notification (basic implementation)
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

// Add some sample interactions
document.addEventListener('keydown', function(e) {
    // Close modal with Escape key
    if (e.key === 'Escape' && complaintModal.style.display === 'block') {
        closeModalHandler();
    }
});

// Add click handlers for table rows (for future enhancement)
document.addEventListener('click', function(e) {
    const row = e.target.closest('tbody tr');
    if (row && !row.querySelector('.empty-state')) {
        // Add row click functionality here
        // For example, show complaint details
        console.log('Complaint row clicked');
    }
});

// Simulate real-time updates (optional)
function simulateUpdates() {
    setInterval(() => {
        // Randomly update a complaint status
        if (complaints.length > 0 && Math.random() < 0.1) {
            const randomIndex = Math.floor(Math.random() * complaints.length);
            const statuses = ['Pending', 'In Progress', 'Resolved'];
            const currentStatus = complaints[randomIndex].status;
            const availableStatuses = statuses.filter(s => s !== currentStatus);
            
            if (availableStatuses.length > 0) {
                complaints[randomIndex].status = availableStatuses[Math.floor(Math.random() * availableStatuses.length)];
                updateStats();
                renderComplaints();
            }
        }
    }, 10000); // Update every 10 seconds
}

// Uncomment to enable real-time simulation
// simulateUpdates();