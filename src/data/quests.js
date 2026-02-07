export const QUESTS = {
  'html-village': {
    id: 'html-village',
    title: 'HTML Village Foundation',
    difficulty: 1,
    category: 'HTML',
    xpReward: 100,
    estimatedTime: '15 min',
    prerequisites: [],
    description: 'The village needs a foundation! Learn HTML basics to build the welcome page.',
    story: '"Greetings, traveler! I am Elder Markup, guardian of the HTML Village. Our village needs a proper foundation - a welcome page to greet all visitors. Will you help us build it?"',
    objectives: [
      'Create proper HTML document structure',
      'Add a heading and welcome message',
      'Include an image of the village',
      'Add a navigation link'
    ],
    starterCode: `<!-- Build your village welcome page here -->
`,
    solution: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Welcome to HTML Village</title>
</head>
<body>
    <h1>Welcome to HTML Village</h1>
    <p>A peaceful place where code comes to life!</p>
    <img src="village.png" alt="HTML Village">
    <a href="#explore">Explore the Village</a>
</body>
</html>`,
    tests: [
      {
        name: 'Has DOCTYPE declaration',
        check: (code) => code.includes('<!DOCTYPE html>'),
        hint: 'Every HTML document should start with <!DOCTYPE html>'
      },
      {
        name: 'Has html, head, and body tags',
        check: (code) => code.includes('<html') && code.includes('<head>') && code.includes('<body>'),
        hint: 'HTML documents need <html>, <head>, and <body> tags'
      },
      {
        name: 'Has a heading (h1)',
        check: (code) => code.includes('<h1>'),
        hint: 'Add a main heading using the <h1> tag'
      },
      {
        name: 'Has a paragraph',
        check: (code) => code.includes('<p>'),
        hint: 'Add a welcome message using the <p> tag'
      },
      {
        name: 'Has an image',
        check: (code) => code.includes('<img'),
        hint: 'Add an image using the <img> tag with src and alt attributes'
      },
      {
        name: 'Has a link',
        check: (code) => code.includes('<a ') && code.includes('href='),
        hint: 'Add a link using the <a> tag with an href attribute'
      }
    ],
    hints: [
      'Start with the basic HTML structure: <!DOCTYPE html>, <html>, <head>, and <body>',
      'Use <h1> for the main heading and <p> for paragraphs',
      'Images use <img src="..." alt="..."> and links use <a href="...">text</a>'
    ]
  },

  'css-forest': {
    id: 'css-forest',
    title: 'CSS Forest Styling',
    difficulty: 2,
    category: 'CSS',
    xpReward: 150,
    estimatedTime: '20 min',
    prerequisites: ['html-village'],
    description: 'Journey into the CSS Forest to learn the art of styling and bring color to your village.',
    story: '"Welcome to the CSS Forest, young developer! I am Stylia, the CSS Enchantress. Your village looks plain and gray. Let me teach you the magic of styling to make it beautiful!"',
    objectives: [
      'Style the page with background colors',
      'Change font family and sizes',
      'Center content using CSS',
      'Add hover effects to links'
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Styled Village</title>
    <style>
        /* Add your CSS magic here */
        
    </style>
</head>
<body>
    <h1>Welcome to HTML Village</h1>
    <p>A peaceful place where code comes to life!</p>
    <a href="#explore">Explore the Village</a>
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Styled Village</title>
    <style>
        body {
            background-color: #2D3748;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
        }
        
        h1 {
            color: #00D9A3;
            font-size: 36px;
        }
        
        p {
            font-size: 18px;
            margin: 20px 0;
        }
        
        a {
            color: #00B8D4;
            text-decoration: none;
            font-size: 20px;
        }
        
        a:hover {
            color: #FFD700;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <h1>Welcome to HTML Village</h1>
    <p>A peaceful place where code comes to life!</p>
    <a href="#explore">Explore the Village</a>
</body>
</html>`,
    tests: [
      {
        name: 'Body has background color',
        check: (code) => /body\s*{[^}]*background-color:/i.test(code),
        hint: 'Add background-color to the body selector'
      },
      {
        name: 'Body has text color',
        check: (code) => /body\s*{[^}]*color:/i.test(code),
        hint: 'Add color property to the body selector'
      },
      {
        name: 'H1 is styled',
        check: (code) => /h1\s*{[^}]*color:/i.test(code),
        hint: 'Style the h1 element with a color'
      },
      {
        name: 'Content is centered',
        check: (code) => /text-align:\s*center/i.test(code),
        hint: 'Use text-align: center to center the content'
      },
      {
        name: 'Link has hover effect',
        check: (code) => /a:hover/i.test(code),
        hint: 'Add a:hover selector to style links on hover'
      }
    ],
    hints: [
      'CSS selectors target HTML elements: body { property: value; }',
      'Use background-color, color, font-size, and text-align properties',
      'The :hover pseudo-class applies styles when you hover over an element'
    ]
  },

  'js-mountain': {
    id: 'js-mountain',
    title: 'JavaScript Mountain Logic',
    difficulty: 3,
    category: 'JavaScript',
    xpReward: 200,
    estimatedTime: '25 min',
    prerequisites: ['css-forest'],
    description: 'Climb JavaScript Mountain to learn the ancient art of interactivity and logic.',
    story: '"Brave coder, you have reached JavaScript Mountain! I am Scriptus, keeper of logic and interactivity. Your village is beautiful but lifeless. Let me teach you to bring it to life with JavaScript!"',
    objectives: [
      'Create variables to store data',
      'Write a function to change text',
      'Add click event listener to button',
      'Update DOM elements dynamically'
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Interactive Village</title>
    <style>
        body {
            background-color: #2D3748;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
        }
        button {
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <h1 id="message">Welcome to HTML Village</h1>
    <p id="counter">Visitors: 0</p>
    <button id="visitBtn">Visit Village</button>
    
    <script>
        // Add your JavaScript magic here
        
    </script>
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Interactive Village</title>
    <style>
        body {
            background-color: #2D3748;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
        }
        button {
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <h1 id="message">Welcome to HTML Village</h1>
    <p id="counter">Visitors: 0</p>
    <button id="visitBtn">Visit Village</button>
    
    <script>
        let visitorCount = 0;
        
        function updateMessage() {
            const messageEl = document.getElementById('message');
            messageEl.textContent = 'Thank you for visiting!';
        }
        
        function incrementCounter() {
            visitorCount++;
            const counterEl = document.getElementById('counter');
            counterEl.textContent = 'Visitors: ' + visitorCount;
        }
        
        const button = document.getElementById('visitBtn');
        button.addEventListener('click', function() {
            updateMessage();
            incrementCounter();
        });
    </script>
</body>
</html>`,
    tests: [
      {
        name: 'Has a variable declaration',
        check: (code) => /let\s+\w+|const\s+\w+|var\s+\w+/.test(code),
        hint: 'Declare a variable using let, const, or var'
      },
      {
        name: 'Has a function definition',
        check: (code) => /function\s+\w+\s*\(/.test(code),
        hint: 'Create a function using the function keyword'
      },
      {
        name: 'Uses getElementById',
        check: (code) => /getElementById/.test(code),
        hint: 'Use document.getElementById() to select elements'
      },
      {
        name: 'Has event listener',
        check: (code) => /addEventListener/.test(code),
        hint: 'Add an event listener using addEventListener()'
      },
      {
        name: 'Updates DOM content',
        check: (code) => /textContent|innerHTML/.test(code),
        hint: 'Update element content using textContent or innerHTML'
      }
    ],
    hints: [
      'Variables store data: let count = 0;',
      'Functions are reusable blocks of code: function doSomething() { }',
      'Get elements with document.getElementById("id") and add listeners with addEventListener("click", function)'
    ]
  },

  'flexbox-temple': {
    id: 'flexbox-temple',
    title: 'Flexbox Temple Layout',
    difficulty: 3,
    category: 'CSS',
    xpReward: 200,
    estimatedTime: '30 min',
    prerequisites: ['css-forest'],
    description: 'Enter the Flexbox Temple to master the ancient art of responsive layouts.',
    story: '"Welcome to the Flexbox Temple, layout apprentice! I am Flexia, master of alignment and distribution. Learn to arrange elements with precision and grace!"',
    objectives: [
      'Create a flex container',
      'Build a responsive navigation bar',
      'Create a card grid layout',
      'Center items vertically and horizontally'
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Flexbox Temple</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background-color: #1A202C;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
        }
        
        /* Add your flexbox magic here */
        
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="logo">Village</div>
        <div class="nav-links">
            <a href="#">Home</a>
            <a href="#">Quests</a>
            <a href="#">Profile</a>
        </div>
    </nav>
    
    <div class="card-container">
        <div class="card">Building 1</div>
        <div class="card">Building 2</div>
        <div class="card">Building 3</div>
    </div>
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Flexbox Temple</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background-color: #1A202C;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
        }
        
        .navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            background-color: #2D3748;
        }
        
        .logo {
            font-size: 24px;
            font-weight: bold;
        }
        
        .nav-links {
            display: flex;
            gap: 20px;
        }
        
        .nav-links a {
            color: #00B8D4;
            text-decoration: none;
        }
        
        .card-container {
            display: flex;
            justify-content: center;
            gap: 20px;
            padding: 40px;
            flex-wrap: wrap;
        }
        
        .card {
            background-color: #2D3748;
            padding: 40px;
            border-radius: 8px;
            min-width: 200px;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="logo">Village</div>
        <div class="nav-links">
            <a href="#">Home</a>
            <a href="#">Quests</a>
            <a href="#">Profile</a>
        </div>
    </nav>
    
    <div class="card-container">
        <div class="card">Building 1</div>
        <div class="card">Building 2</div>
        <div class="card">Building 3</div>
    </div>
</body>
</html>`,
    tests: [
      {
        name: 'Navbar uses flexbox',
        check: (code) => /\.navbar\s*{[^}]*display:\s*flex/i.test(code),
        hint: 'Set display: flex on the navbar class'
      },
      {
        name: 'Navbar has space-between',
        check: (code) => /justify-content:\s*space-between/i.test(code),
        hint: 'Use justify-content: space-between to space items'
      },
      {
        name: 'Nav links use flexbox',
        check: (code) => /\.nav-links\s*{[^}]*display:\s*flex/i.test(code),
        hint: 'Make nav-links a flex container'
      },
      {
        name: 'Card container uses flexbox',
        check: (code) => /\.card-container\s*{[^}]*display:\s*flex/i.test(code),
        hint: 'Set display: flex on card-container'
      },
      {
        name: 'Cards are centered',
        check: (code) => /justify-content:\s*center/i.test(code),
        hint: 'Use justify-content: center to center the cards'
      }
    ],
    hints: [
      'display: flex makes an element a flex container',
      'justify-content controls horizontal alignment, align-items controls vertical',
      'gap adds space between flex items'
    ]
  },

  'auth-fortress': {
    id: 'auth-fortress',
    title: 'Authentication Fortress',
    difficulty: 4,
    category: 'JavaScript',
    xpReward: 300,
    estimatedTime: '35 min',
    prerequisites: ['js-mountain'],
    description: 'Build the Authentication Fortress to protect your village with secure login systems.',
    story: '"Greetings, security apprentice! I am Guardius, protector of the Authentication Fortress. Our village needs protection! Build a login system to keep our citizens safe!"',
    objectives: [
      'Create a login form with validation',
      'Check email format',
      'Validate password strength',
      'Store user data in localStorage'
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Authentication Fortress</title>
    <style>
        body {
            background-color: #1A202C;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        
        .login-form {
            background-color: #2D3748;
            padding: 40px;
            border-radius: 8px;
            width: 300px;
        }
        
        input {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: none;
            border-radius: 4px;
        }
        
        button {
            width: 100%;
            padding: 10px;
            background-color: #6C5CE7;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        
        .error {
            color: #FF6B6B;
            font-size: 12px;
        }
        
        .success {
            color: #00D9A3;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="login-form">
        <h2>Login to Village</h2>
        <input type="email" id="email" placeholder="Email">
        <div id="emailError" class="error"></div>
        <input type="password" id="password" placeholder="Password">
        <div id="passwordError" class="error"></div>
        <button onclick="handleLogin()">Login</button>
        <div id="message"></div>
    </div>
    
    <script>
        // Add your authentication logic here
        
    </script>
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Authentication Fortress</title>
    <style>
        body {
            background-color: #1A202C;
            color: #E2E8F0;
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        
        .login-form {
            background-color: #2D3748;
            padding: 40px;
            border-radius: 8px;
            width: 300px;
        }
        
        input {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: none;
            border-radius: 4px;
        }
        
        button {
            width: 100%;
            padding: 10px;
            background-color: #6C5CE7;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        
        .error {
            color: #FF6B6B;
            font-size: 12px;
        }
        
        .success {
            color: #00D9A3;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="login-form">
        <h2>Login to Village</h2>
        <input type="email" id="email" placeholder="Email">
        <div id="emailError" class="error"></div>
        <input type="password" id="password" placeholder="Password">
        <div id="passwordError" class="error"></div>
        <button onclick="handleLogin()">Login</button>
        <div id="message"></div>
    </div>
    
    <script>
        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        function validatePassword(password) {
            return password.length >= 8;
        }
        
        function handleLogin() {
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            const message = document.getElementById('message');
            
            emailError.textContent = '';
            passwordError.textContent = '';
            message.textContent = '';
            
            let isValid = true;
            
            if (!validateEmail(email)) {
                emailError.textContent = 'Please enter a valid email';
                isValid = false;
            }
            
            if (!validatePassword(password)) {
                passwordError.textContent = 'Password must be at least 8 characters';
                isValid = false;
            }
            
            if (isValid) {
                const userData = {
                    email: email,
                    loginTime: new Date().toISOString()
                };
                localStorage.setItem('user', JSON.stringify(userData));
                message.className = 'success';
                message.textContent = 'Login successful!';
            }
        }
    </script>
</body>
</html>`,
    tests: [
      {
        name: 'Has email validation function',
        check: (code) => /function\s+validateEmail|const\s+validateEmail\s*=/.test(code),
        hint: 'Create a validateEmail function'
      },
      {
        name: 'Uses regex for email validation',
        check: (code) => /\/.*@.*\/|new RegExp/.test(code),
        hint: 'Use a regular expression to validate email format'
      },
      {
        name: 'Has password validation',
        check: (code) => /function\s+validatePassword|const\s+validatePassword\s*=/.test(code),
        hint: 'Create a validatePassword function'
      },
      {
        name: 'Checks password length',
        check: (code) => /\.length/.test(code),
        hint: 'Check the password length using .length property'
      },
      {
        name: 'Uses localStorage',
        check: (code) => /localStorage\.setItem/.test(code),
        hint: 'Store user data using localStorage.setItem()'
      }
    ],
    hints: [
      'Email validation: use regex pattern /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/',
      'Password validation: check if password.length >= 8',
      'Store data: localStorage.setItem("key", JSON.stringify(data))'
    ]
  }
};

export const QUEST_ORDER = [
  'html-village',
  'css-forest',
  'js-mountain',
  'flexbox-temple',
  'auth-fortress'
];
