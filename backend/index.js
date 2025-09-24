const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

// Demo API endpoint
app.get('/api/demo', (req, res) => {
	res.json({ message: 'Hello from Express demo API!' });
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
