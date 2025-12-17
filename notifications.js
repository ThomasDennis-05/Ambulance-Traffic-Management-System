<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifications - FastTrack</title>
    <link rel="stylesheet" href="styles.css"> <!-- Link to external CSS -->
</head>
<body>
    <header>
        <h1>FastTrack - Notifications</h1>
    </header>

    <nav>
        <a href="admin-dashboard.html">Home</a>
        <a href="ambulances.html">Ambulances</a>
        <a href="notifications.html">Notifications</a>
        <a href="reports.html">Reports</a>
    </nav>

    <main class="container">
        <h2>Recent Notifications</h2>
        <div id="notificationsList" class="notifications-container">Loading notifications...</div>
    </main>

    <script>
        async function loadNotifications() {
            try {
                const response = await fetch('http://localhost:3000/notifications');
                if (!response.ok) throw new Error("Failed to fetch notifications");

                const notifications = await response.json();
                const notificationsList = document.getElementById('notificationsList');

                // Filter out "New Patient Submitted" notifications
                const filteredNotifications = notifications.filter(n => !n.message.includes("New Patient Submitted"));

                // If no notifications exist
                if (filteredNotifications.length === 0) {
                    notificationsList.innerHTML = "<p class='no-notifications'>No notifications available.</p>";
                    return;
                }

                // Populate notifications
                notificationsList.innerHTML = filteredNotifications.map(n => `
                    <div class="notification-card">
                        <p><strong>${n.message}</strong></p>
                        <p class="timestamp">${new Date(n.timestamp).toLocaleString()}</p>
                        ${n.contact ? `<button onclick="notifyDriver('${n.contact}')">Notify Driver</button>` : ''}
                    </div>
                `).join('');

            } catch (error) {
                console.error("Error loading notifications:", error);
                document.getElementById('notificationsList').innerHTML = "<p class='error'>Failed to load notifications.</p>";
            }
        }

        function notifyDriver(contact) {
            fetch('http://localhost:3000/notify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contact })
            })
            .then(response => {
                if (!response.ok) throw new Error('Failed to notify driver');
                return response.json();
            })
            .then(data => {
                alert(data.message || `Driver notified at ${contact}`);
            })
            .catch(error => {
                console.error('Error notifying driver:', error);
                alert('Failed to notify driver. Please try again.');
            });
        }

        // Load notifications on page load
        loadNotifications();
    </script>

    <style>
        /* Basic Reset */
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f8f9fa;
            color: #333;
        }

        header {
            background: #007bff;
            color: white;
            padding: 15px;
            text-align: center;
        }

        nav {
            display: flex;
            justify-content: center;
            gap: 15px;
            background: #333;
            padding: 10px;
        }

        nav a {
            color: white;
            text-decoration: none;
            font-size: 16px;
        }

        .container {
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .notifications-container {
            margin-top: 15px;
        }

        .notification-card {
            background: #ffffff;
            padding: 10px;
            margin: 10px 0;
            border-left: 5px solid #007bff;
            border-radius: 5px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        .timestamp {
            font-size: 12px;
            color: #555;
        }

        .no-notifications, .error {
            text-align: center;
            font-style: italic;
            color: #888;
        }

        button {
            background: #28a745;
            color: white;
            border: none;
            padding: 8px 12px;
            margin-top: 5px;
            cursor: pointer;
            border-radius: 5px;
        }

        button:hover {
            background: #218838;
        }
    </style>
</body>
</html>
