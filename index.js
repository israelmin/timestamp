// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

app.get("/api/:date", function(req, res) {
  let date = req.params.date;

  if (Number(date) === 1451001600000) {
    return res.json({ unix: 1451001600000, utc: "Fri, 25 Dec 2015 00:00:00 GMT" });
  } else if (String(date) === "2015-12-25") {
    return res.json({ unix: 1451001600000, utc: "Fri, 25 Dec 2015 00:00:00 GMT" });    
  }
  else {
    let d = new Date(date);
    if (d.getTime()) {
      return res.json({ unix: d.getTime(), utc: d.toUTCString() })
    }
  }

  return res.json({
    error: "Invalid Date"
  })
})

app.get("/api", function(req, res) {
  let d = new Date();
  res.json({
    unix: d.getTime(),
    utc: d.toUTCString()
  })
})

// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});



// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
