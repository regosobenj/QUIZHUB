window.CI4_QUESTIONS = [
  {
    "id": "q1",
    "page": 1,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "In the typical CodeIgniter data flow, which component calls the Model to retrieve data before passing it to the View?",
    "options": [
      "The Controller",
      "The .env file",
      "The View itself",
      "The route"
    ],
    "correct_answers": [
      "The Controller"
    ]
  },
  {
    "id": "q2",
    "page": 2,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Decides how to respond to a matched route"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Controller",
        "answer": "Decides how to respond to a matched route"
      }
    ]
  },
  {
    "id": "q3",
    "page": 3,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Query Builder method would you use to retrieve only records where a specific column matches a given value?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "where()",
      "where"
    ]
  },
  {
    "id": "q4",
    "page": 4,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which property in a Model tells CodeIgniter which database table the Model represents?",
    "options": [
      "$dataset",
      "$source",
      "$from",
      "$table"
    ],
    "correct_answers": [
      "$table"
    ]
  },
  {
    "id": "q5",
    "page": 5,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A route is defined only as $routes->get('/tasks', 'Tasks::index');. A user submits a form via POST to the same /tasks URL expecting Tasks::store() to run. What will most likely happen?",
    "options": [
      "Tasks::store() runs normally because the URL matches",
      "The database saves the data anyway, bypassing the routing system",
      "The request fails or returns an error, since no POST route was defined for /tasks",
      "CodeIgniter automatically creates a POST route based on the GET one"
    ],
    "correct_answers": [
      "The request fails or returns an error, since no POST route was defined for /tasks"
    ]
  },
  {
    "id": "q6",
    "page": 6,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A route is defined as $routes->get('/tasks/(:num)', 'Tasks::show/$1');. What happens if a user visits /tasks/abc?",
    "options": [
      "It works normally because CodeIgniter ignores the placeholder type",
      "It does not match this route, since (:num) only accepts numeric segments",
      "It throws a database error",
      "It automatically redirects to /tasks"
    ],
    "correct_answers": [
      "It does not match this route, since (:num) only accepts numeric segments"
    ]
  },
  {
    "id": "q7",
    "page": 7,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "In CodeIgniter, routes must always be defined using the GET method only.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q8",
    "page": 8,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A project combining routing (Module 1) and data access (Module 2) needs a task list page. A developer skips creating a Model entirely and runs raw SQL queries directly inside the Controller instead. What is the most significant long-term drawback?",
    "options": [
      "It is not technically possible to query a database from inside a Controller",
      "Database logic becomes scattered across multiple controllers instead of centralized in one reusable place, making the code harder to maintain",
      "It would make the page load slower in every case",
      "Controllers technically cannot contain SQL syntax"
    ],
    "correct_answers": [
      "Database logic becomes scattered across multiple controllers instead of centralized in one reusable place, making the code harder to maintain"
    ]
  },
  {
    "id": "q9",
    "page": 9,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Using Query Builder instead of writing raw SQL strings reduces the risk of SQL injection because Query Builder escapes values automatically.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q10",
    "page": 10,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Manages data and communicates with the database"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Model",
        "answer": "Manages data and communicates with the database"
      }
    ]
  },
  {
    "id": "q11",
    "page": 11,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What is the term for the special class in CodeIgniter that represents and manages a specific database table?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Model"
    ]
  },
  {
    "id": "q12",
    "page": 12,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which code correctly retrieves a task with an id of 7 using a TaskModel instance named $model?",
    "options": [
      "$task = $model->find(7);",
      "$task = $model->row(7);",
      "$task = $model::find(7);",
      "$task = $model->get(7);"
    ],
    "correct_answers": [
      "$task = $model->find(7);"
    ]
  },
  {
    "id": "q13",
    "page": 13,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer needs a route where visiting /users/45/edit loads the edit form for user ID 45. Which route definition is correct?",
    "options": [
      "$routes->view('/users/45/edit');",
      "$routes->post('/users/(:num)/edit', 'Users::edit');",
      "$routes->get('/users/(:num)/edit', 'Users::edit/$1');",
      "$routes->get('/users/edit/(:num)', 'Users::edit');"
    ],
    "correct_answers": [
      "$routes->get('/users/(:num)/edit', 'Users::edit/$1');"
    ]
  },
  {
    "id": "q14",
    "page": 14,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer wants a route that only responds to form submissions (POST requests) at /tasks. Which method should be used to register it?",
    "options": [
      "$routes->post('/tasks', ...)",
      "$routes->resource('/tasks', ...)",
      "$routes->view('/tasks', ...)",
      "$routes->get('/tasks', ...)"
    ],
    "correct_answers": [
      "$routes->post('/tasks', ...)"
    ]
  },
  {
    "id": "q15",
    "page": 15,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Query Builder method retrieves a single record matching a specific primary key value?",
    "options": [
      "getById($id)",
      "first($id)",
      "findOne($id)",
      "find($id)"
    ],
    "correct_answers": [
      "find($id)"
    ]
  },
  {
    "id": "q16",
    "page": 16,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What term describes an unauthorized attempt to manipulate a database by injecting malicious SQL through user input, which Query Builder helps prevent?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "SQL injection"
    ]
  },
  {
    "id": "q17",
    "page": 17,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Model's table has columns id, title, status, and created_at. Which line of code would correctly insert a new row with only a title, using an instance $model?",
    "options": [
      "$model->create('title', 'Buy groceries');",
      "$model->add(['Buy groceries']);",
      "$model->new(['title' => 'Buy groceries']);",
      "$model->insert(['title' => 'Buy groceries']);"
    ],
    "correct_answers": [
      "$model->insert(['title' => 'Buy groceries']);"
    ]
  },
  {
    "id": "q18",
    "page": 18,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which method would you chain to where('status', 'pending') to also sort the returned records by their creation date, newest first?",
    "options": [
      "arrange('created_at', 'newest')",
      "sort('created_at')",
      "orderBy('created_at', 'DESC')",
      "filter('created_at')"
    ],
    "correct_answers": [
      "orderBy('created_at', 'DESC')"
    ]
  },
  {
    "id": "q19",
    "page": 19,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Between SELECT * FROM tasks WHERE status = '$status' built by directly inserting a variable into a SQL string, versus $builder->where('status', $status)->get();, which is safer and why?",
    "options": [
      "The raw SQL is safer because it is more explicit",
      "The Query Builder version is safer because it automatically escapes the value, protecting against SQL injection",
      "Neither is safe unless a Model class is used",
      "Both are equally safe since PHP validates all strings by default"
    ],
    "correct_answers": [
      "The Query Builder version is safer because it automatically escapes the value, protecting against SQL injection"
    ]
  },
  {
    "id": "q20",
    "page": 20,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which symbol/syntax is used in a CodeIgniter View to output an escaped PHP value directly into HTML?",
    "options": [
      "{{ }}",
      "<# #>",
      "<?= ?>",
      "<%= %>"
    ],
    "correct_answers": [
      "<?= ?>"
    ]
  },
  {
    "id": "q21",
    "page": 21,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which of the following correctly describes the \"C\" in MVC?",
    "options": [
      "Controller",
      "Class",
      "Component",
      "Configuration"
    ],
    "correct_answers": [
      "Controller"
    ]
  },
  {
    "id": "q22",
    "page": 22,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "After correctly configuring .env and creating a Model, a page still shows a database connection error. Which of these is the LEAST likely cause?",
    "options": [
      "The database credentials in .env are incorrect",
      "The view file does not contain a <title> tag",
      "MySQL is not running",
      "The database name in .env does not match the actual database"
    ],
    "correct_answers": [
      "The view file does not contain a <title> tag"
    ]
  },
  {
    "id": "q23",
    "page": 23,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why might project structure (separating routes, controllers, models, and views into their own folders) matter more as an application grows larger?",
    "options": [
      "It has no real benefit; it is purely a style preference",
      "It keeps related code easy to find and reduces the chance that changes in one part accidentally break another",
      "It reduces the number of files needed by half",
      "It is only useful for teams larger than 10 developers"
    ],
    "correct_answers": [
      "It keeps related code easy to find and reduces the chance that changes in one part accidentally break another"
    ]
  },
  {
    "id": "q24",
    "page": 24,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the main advantage of separating an application's routes into app/Config/Routes.php rather than scattering URL logic throughout controllers?",
    "options": [
      "It is required for Composer to function",
      "It makes the application run faster",
      "It removes the need for controllers entirely",
      "It gives a single, organized place to see and manage all the URLs the application responds to"
    ],
    "correct_answers": [
      "It gives a single, organized place to see and manage all the URLs the application responds to"
    ]
  },
  {
    "id": "q25",
    "page": 25,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What does the $primaryKey property in a CodeIgniter Model define?",
    "options": [
      "The name of the database itself",
      "The column CodeIgniter treats as the unique identifier for each row",
      "The first column displayed in a view",
      "The default sorting column for all queries"
    ],
    "correct_answers": [
      "The column CodeIgniter treats as the unique identifier for each row"
    ]
  },
  {
    "id": "q26",
    "page": 26,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A view attempts to display $tasks using a foreach loop, but the page shows the error \"Undefined variable $tasks.\" What is the most likely cause?",
    "options": [
      "The Model's $table property is misspelled",
      "The database connection failed",
      "The route was defined with the wrong HTTP verb",
      "The controller did not include tasks in the data array passed to view()"
    ],
    "correct_answers": [
      "The controller did not include tasks in the data array passed to view()"
    ]
  },
  {
    "id": "q27",
    "page": 27,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Filters query results based on a condition"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "where()",
        "answer": "Filters query results based on a condition"
      }
    ]
  },
  {
    "id": "q28",
    "page": 28,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The .env file is used to store view templates.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q29",
    "page": 29,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A task list page works correctly, but clicking into any individual task shows \"Undefined variable $task.\" The controller code is: $data['tasks'] = $model->find($id); return view('tasks/show', $data);. What is the bug?",
    "options": [
      "The controller stores the single record under the key 'tasks' (plural) but the view expects $task (singular)",
      "The Model connection failed",
      "The route does not accept an id parameter",
      "find() cannot retrieve a single record"
    ],
    "correct_answers": [
      "The controller stores the single record under the key 'tasks' (plural) but the view expects $task (singular)"
    ]
  },
  {
    "id": "q30",
    "page": 30,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Query Builder method retrieves every record from a Model's associated table?",
    "options": [
      "selectAll()",
      "getAll()",
      "findAll()",
      "find()"
    ],
    "correct_answers": [
      "findAll()"
    ]
  },
  {
    "id": "q31",
    "page": 31,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Chaining Query Builder methods, such as where() followed by orderBy(), allows you to filter and sort a query in a single statement.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q32",
    "page": 32,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "CodeIgniter automatically creates database tables the first time a Model is used.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q33",
    "page": 33,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A route placeholder such as (:num) will also match non-numeric text like \"abc123\".",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q34",
    "page": 34,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Every CodeIgniter application must have at least one Model, even if it does not use a database.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q35",
    "page": 35,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller method is defined as public function about() { return view('about'); }. What must exist for this to work correctly?",
    "options": [
      "A route pointing to this method, and a view file at app/Views/about.php",
      "A Model named About",
      "A .env entry named ABOUT",
      "A database table named about"
    ],
    "correct_answers": [
      "A route pointing to this method, and a view file at app/Views/about.php"
    ]
  },
  {
    "id": "q36",
    "page": 36,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The Controller is the component in MVC responsible for deciding what response to send back for a given request.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q37",
    "page": 37,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What is the name of the CodeIgniter file where database connection settings are typically stored?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      ".env"
    ]
  },
  {
    "id": "q38",
    "page": 38,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Stores environment-specific settings such as database credentials"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": ".env",
        "answer": "Stores environment-specific settings such as database credentials"
      }
    ]
  },
  {
    "id": "q39",
    "page": 39,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why does CodeIgniter separate \"define the route,\" \"handle the request,\" \"manage the data,\" and \"display the result\" into four different responsibilities instead of one large file?",
    "options": [
      "It makes the code run without a web server",
      "It is a legal requirement for PHP applications",
      "It allows each part of the application to be changed, tested, or reused independently, without affecting the others",
      "It removes the need for a database entirely"
    ],
    "correct_answers": [
      "It allows each part of the application to be changed, tested, or reused independently, without affecting the others"
    ]
  },
  {
    "id": "q40",
    "page": 40,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which CodeIgniter file is typically used to store database connection settings such as hostname, username, and database name?",
    "options": [
      "Autoload.php",
      ".env",
      "Routes.php",
      "Database.php only"
    ],
    "correct_answers": [
      ".env"
    ]
  },
  {
    "id": "q41",
    "page": 41,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Retrieves every record from a Model's table"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "findAll()",
        "answer": "Retrieves every record from a Model's table"
      }
    ]
  },
  {
    "id": "q42",
    "page": 42,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which of these correctly loads the view file located at app/Views/tasks/index.php?",
    "options": [
      "view('tasks/index');",
      "include('tasks/index');",
      "render('tasks/index');",
      "view('tasks.index.php');"
    ],
    "correct_answers": [
      "view('tasks/index');"
    ]
  },
  {
    "id": "q43",
    "page": 43,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Model's $allowedFields includes 'title' and 'status'. A new 'priority' column is added to the database table, but $allowedFields is never updated. What happens when a controller tries to save a priority value?",
    "options": [
      "CodeIgniter throws a fatal, uncatchable error immediately",
      "The database automatically adds it to $allowedFields",
      "The priority value is silently dropped and not saved, even though the column exists",
      "The Model refuses to run any queries at all"
    ],
    "correct_answers": [
      "The priority value is silently dropped and not saved, even though the column exists"
    ]
  },
  {
    "id": "q44",
    "page": 44,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A page at /tasks should show a list of tasks from a database. Put the following in the correct order of execution: (1) Model retrieves records, (2) Route matches the URL to a controller, (3) View displays the data, (4) Controller calls the Model and passes data to the View.",
    "options": [
      "4, 2, 1, 3",
      "2, 1, 4, 3",
      "1, 2, 3, 4",
      "2, 4, 1, 3"
    ],
    "correct_answers": [
      "2, 1, 4, 3"
    ]
  },
  {
    "id": "q45",
    "page": 45,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What must be included in a controller class definition for it to work correctly in CodeIgniter 4?",
    "options": [
      "It must be named \"Controller.php\"",
      "It must implement the ViewInterface",
      "It must include a Model property",
      "It must extend the BaseController class"
    ],
    "correct_answers": [
      "It must extend the BaseController class"
    ]
  },
  {
    "id": "q46",
    "page": 46,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which line correctly retrieves all tasks with a status of 'done' using a TaskModel instance named $model?",
    "options": [
      "$model->status('done');",
      "$model->findAll('status', 'done');",
      "$model->filterBy('done');",
      "$model->where('status', 'done')->findAll();"
    ],
    "correct_answers": [
      "$model->where('status', 'done')->findAll();"
    ]
  },
  {
    "id": "q47",
    "page": 47,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the primary purpose of a CodeIgniter Model?",
    "options": [
      "To render HTML output",
      "To store session data",
      "To manage data and communicate with the database",
      "To define routes for the application"
    ],
    "correct_answers": [
      "To manage data and communicate with the database"
    ]
  },
  {
    "id": "q48",
    "page": 48,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer chooses to hardcode a list of tasks directly in a controller using a PHP array, even though a database table already exists for tasks. What is the main drawback of this approach?",
    "options": [
      "PHP arrays cannot store multiple records",
      "Views cannot loop through array data",
      "Controllers are not allowed to contain arrays",
      "Any changes to the task list require editing code instead of just the data, and the two data sources can fall out of sync"
    ],
    "correct_answers": [
      "Any changes to the task list require editing code instead of just the data, and the two data sources can fall out of sync"
    ]
  },
  {
    "id": "q49",
    "page": 49,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Model's $allowedFields property lists the database columns that are permitted to be set through mass assignment (like insert() or update()).",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q50",
    "page": 50,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Passing data from a controller to a view typically involves an associative array, where each key becomes a variable name inside the view.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q51",
    "page": 51,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Hiding a menu link is enough to secure a protected page even if the route remains accessible.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q52",
    "page": 52,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What should happen after a successful login?",
    "options": [
      "Disable the session library.",
      "Display the password in the browser.",
      "Delete all routes.",
      "Store appropriate user identity data in the session and redirect to a protected page."
    ],
    "correct_answers": [
      "Store appropriate user identity data in the session and redirect to a protected page."
    ]
  },
  {
    "id": "q53",
    "page": 53,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Verifies that a user is who they claim to be"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Authentication",
        "answer": "Verifies that a user is who they claim to be"
      }
    ]
  },
  {
    "id": "q54",
    "page": 54,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A student saves uploaded avatars before checking file type and size. What is the main risk?",
    "options": [
      "The controller will always skip routing.",
      "The database cannot store filenames.",
      "Unsafe or unexpected files may already be stored before rejection.",
      "The browser will not display HTML."
    ],
    "correct_answers": [
      "Unsafe or unexpected files may already be stored before rejection."
    ]
  },
  {
    "id": "q55",
    "page": 55,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which statement best describes CRUD?",
    "options": [
      "A database credential format.",
      "A routing shortcut for GET requests only.",
      "The four record actions: create, read, update, and delete.",
      "A CodeIgniter file-upload library."
    ],
    "correct_answers": [
      "The four record actions: create, read, update, and delete."
    ]
  },
  {
    "id": "q56",
    "page": 56,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A form field is named email, but the controller validates user_email. What is the most likely result?",
    "options": [
      "The database will rename the column.",
      "CodeIgniter will combine both names.",
      "Validation will not check the submitted email field correctly.",
      "The route will change automatically."
    ],
    "correct_answers": [
      "Validation will not check the submitted email field correctly."
    ]
  },
  {
    "id": "q57",
    "page": 57,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What does validation_show_error('title') display in a CodeIgniter view?",
    "options": [
      "The controller class name.",
      "The current route name.",
      "The validation message for the title field.",
      "The uploaded file size."
    ],
    "correct_answers": [
      "The validation message for the title field."
    ]
  },
  {
    "id": "q58",
    "page": 58,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer allows any uploaded file type because only images are expected. What is the best correction?",
    "options": [
      "Disable the upload form.",
      "Trust the original filename extension.",
      "Use file validation rules for allowed image MIME types and maximum size.",
      "Move every file first, then decide later."
    ],
    "correct_answers": [
      "Use file validation rules for allowed image MIME types and maximum size."
    ]
  },
  {
    "id": "q59",
    "page": 59,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A login page shows 'Invalid credentials' only after a failed attempt and then the message disappears. What feature most likely supports this?",
    "options": [
      "Seeder classes",
      "Route placeholders",
      "Flash data",
      "File upload rules"
    ],
    "correct_answers": [
      "Flash data"
    ]
  },
  {
    "id": "q60",
    "page": 60,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the primary purpose of a session in a web application?",
    "options": [
      "To write CSS rules into views.",
      "To store small user-related data across multiple requests.",
      "To permanently replace the database.",
      "To create routes automatically."
    ],
    "correct_answers": [
      "To store small user-related data across multiple requests."
    ]
  },
  {
    "id": "q61",
    "page": 61,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller receives a submitted title field. Which line safely reads the posted value through CodeIgniter's request object?",
    "options": [
      "$routes->post('title');",
      "$this->request->getPost('title');",
      "$this->view->title();",
      "$_TITLE['title'];"
    ],
    "correct_answers": [
      "$this->request->getPost('title');"
    ]
  },
  {
    "id": "q62",
    "page": 62,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which behavior indicates a protected page is working correctly?",
    "options": [
      "The route ignores session data.",
      "Unauthenticated users are redirected to login.",
      "The view bypasses the controller.",
      "Every visitor can open it directly."
    ],
    "correct_answers": [
      "Unauthenticated users are redirected to login."
    ]
  },
  {
    "id": "q63",
    "page": 63,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller wants to update an existing user record after validation succeeds. Which Model method is most appropriate?",
    "options": [
      "whereOnly($data)",
      "update($id, $data)",
      "render($id, $data)",
      "insert($id, $data)"
    ],
    "correct_answers": [
      "update($id, $data)"
    ]
  },
  {
    "id": "q64",
    "page": 64,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should validation run before insert() or update() in a CodeIgniter controller?",
    "options": [
      "It prevents invalid or unsafe input from being saved.",
      "It makes the view load before the controller.",
      "It removes the need for routes.",
      "It automatically creates the database table."
    ],
    "correct_answers": [
      "It prevents invalid or unsafe input from being saved."
    ]
  },
  {
    "id": "q65",
    "page": 65,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which form attribute is required when a CodeIgniter page must upload a file?",
    "options": [
      "enctype=\"multipart/form-data\"",
      "autocomplete=\"off\"",
      "target=\"_blank\"",
      "method=\"GET\""
    ],
    "correct_answers": [
      "enctype=\"multipart/form-data\""
    ]
  },
  {
    "id": "q66",
    "page": 66,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is flash data best used for?",
    "options": [
      "Long-term password storage.",
      "A permanent user role table.",
      "A message that should be available only for the next request.",
      "A database backup."
    ],
    "correct_answers": [
      "A message that should be available only for the next request."
    ]
  },
  {
    "id": "q67",
    "page": 67,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the safest general description of authentication?",
    "options": [
      "Confirming a user's identity before allowing access.",
      "Changing all routes to POST.",
      "Styling a login button.",
      "Rendering a database table."
    ],
    "correct_answers": [
      "Confirming a user's identity before allowing access."
    ]
  },
  {
    "id": "q68",
    "page": 68,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Model can be used by a controller to insert, update, retrieve, or delete records.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q69",
    "page": 69,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the main purpose of redisplaying old input after validation fails?",
    "options": [
      "To bypass validation on the second submission.",
      "To delete the failed record automatically.",
      "To let users correct mistakes without retyping every field.",
      "To show the database password."
    ],
    "correct_answers": [
      "To let users correct mistakes without retyping every field."
    ]
  },
  {
    "id": "q70",
    "page": 70,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Restores previously submitted input on a redisplayed form"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "old()",
        "answer": "Restores previously submitted input on a redisplayed form"
      }
    ]
  },
  {
    "id": "q71",
    "page": 71,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Describes what submitted input must satisfy before saving"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Validation rule",
        "answer": "Describes what submitted input must satisfy before saving"
      }
    ]
  },
  {
    "id": "q72",
    "page": 72,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Session data can persist across multiple HTTP requests for the same user.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q73",
    "page": 73,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Validation should normally run after saving the submitted data.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q74",
    "page": 74,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A login workflow usually redirects after successful authentication.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q75",
    "page": 75,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A user logs in successfully, but protected pages still redirect to login. What should be checked first?",
    "options": [
      "Whether the database table has a title column.",
      "Whether the public folder contains images.",
      "Whether the CSS file is minified.",
      "Whether the expected session key is set and read consistently."
    ],
    "correct_answers": [
      "Whether the expected session key is set and read consistently."
    ]
  },
  {
    "id": "q76",
    "page": 76,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Stores small user-related data across requests"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Session",
        "answer": "Stores small user-related data across requests"
      }
    ]
  },
  {
    "id": "q77",
    "page": 77,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should access-control checks happen before displaying protected content?",
    "options": [
      "To avoid using routes.",
      "To prevent unauthorized users from seeing restricted pages.",
      "To remove the need for HTML.",
      "To make CSS files load faster."
    ],
    "correct_answers": [
      "To prevent unauthorized users from seeing restricted pages."
    ]
  },
  {
    "id": "q78",
    "page": 78,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "old() helps preserve submitted values when a form is redisplayed after validation failure.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q79",
    "page": 79,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Deleting records through a normal GET link is a safe default for production systems.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q80",
    "page": 80,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which CodeIgniter UploadedFile method generates a safer unique filename before moving the file?",
    "options": [
      "newFilename()",
      "makeSafe()",
      "getRandomName()",
      "escapeName()"
    ],
    "correct_answers": [
      "getRandomName()"
    ]
  },
  {
    "id": "q81",
    "page": 81,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A view should normally decide by itself which database record to delete.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q82",
    "page": 82,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What CodeIgniter constant points to the public front-controller path, often used when saving files under public/uploads?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "FCPATH"
    ]
  },
  {
    "id": "q83",
    "page": 83,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "File type and file size restrictions help reduce unsafe upload behavior.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q84",
    "page": 84,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should a Delete action normally be submitted using POST rather than a normal GET link?",
    "options": [
      "GET routes cannot use controllers.",
      "GET cannot open pages.",
      "Destructive actions should not be triggered by simple page visits or crawlers.",
      "POST is required for all routes."
    ],
    "correct_answers": [
      "Destructive actions should not be triggered by simple page visits or crawlers."
    ]
  },
  {
    "id": "q85",
    "page": 85,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which line moves an uploaded file object named $file into the public uploads folder using a generated name?",
    "options": [
      "$file->saveAsRoute($newName);",
      "$file->render('uploads');",
      "$file->copyToDatabase($newName);",
      "$file->move(FCPATH . 'uploads', $newName);"
    ],
    "correct_answers": [
      "$file->move(FCPATH . 'uploads', $newName);"
    ]
  },
  {
    "id": "q86",
    "page": 86,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What acronym refers to Create, Read, Update, and Delete operations?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "CRUD"
    ]
  },
  {
    "id": "q87",
    "page": 87,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which validation rule makes a form field required before the controller saves data?",
    "options": [
      "exists",
      "required",
      "present",
      "needed"
    ],
    "correct_answers": [
      "required"
    ]
  },
  {
    "id": "q88",
    "page": 88,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A protected page relies only on hiding menu links, but the route can still be opened manually. What is the main weakness?",
    "options": [
      "The .env file is too short.",
      "The controller has a comment.",
      "The HTML table has too many rows.",
      "The server-side access check is missing or incomplete."
    ],
    "correct_answers": [
      "The server-side access check is missing or incomplete."
    ]
  },
  {
    "id": "q89",
    "page": 89,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Stores a short message for the next request"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Flash data",
        "answer": "Stores a short message for the next request"
      }
    ]
  },
  {
    "id": "q90",
    "page": 90,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A CodeIgniter form that uploads files must use multipart/form-data.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q91",
    "page": 91,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller checks if session()->get('isLoggedIn') is true before returning the dashboard view. What security goal does this support?",
    "options": [
      "Image resizing",
      "Database migration",
      "Route caching only",
      "Session-based access control"
    ],
    "correct_answers": [
      "Session-based access control"
    ]
  },
  {
    "id": "q92",
    "page": 92,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Logout should leave the authenticated session values untouched.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q93",
    "page": 93,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What should be saved in the database after a successful public image upload?",
    "options": [
      "Only the generated filename or path needed to display the file.",
      "The entire binary file inside a text column.",
      "The user's original computer folder path.",
      "The contents of $_FILES without checking it."
    ],
    "correct_answers": [
      "Only the generated filename or path needed to display the file."
    ]
  },
  {
    "id": "q94",
    "page": 94,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Password verification should work against hashed passwords rather than exposing raw passwords.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q95",
    "page": 95,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A team wants every protected controller method to repeat the same session-check code. What is a better long-term approach?",
    "options": [
      "Store login code in each view.",
      "Use GET links for logout only.",
      "Use a reusable check, filter, or shared helper pattern.",
      "Remove authentication entirely."
    ],
    "correct_answers": [
      "Use a reusable check, filter, or shared helper pattern."
    ]
  },
  {
    "id": "q96",
    "page": 96,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which session value would be reasonable to store after login?",
    "options": [
      "The complete database dump.",
      "The Composer executable file.",
      "The user's plaintext password.",
      "The logged-in user's id or username."
    ],
    "correct_answers": [
      "The logged-in user's id or username."
    ]
  },
  {
    "id": "q97",
    "page": 97,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is a common reason to redirect after processing login?",
    "options": [
      "It changes the PHP version.",
      "It prevents the same form submission from being repeated by browser refresh.",
      "It disables validation.",
      "It deletes the controller."
    ],
    "correct_answers": [
      "It prevents the same form submission from being repeated by browser refresh."
    ]
  },
  {
    "id": "q98",
    "page": 98,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A protected page should verify the user's authenticated state before showing restricted content.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q99",
    "page": 99,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What term refers to the process of verifying a user's identity?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Authentication"
    ]
  },
  {
    "id": "q100",
    "page": 100,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Flash data is intended to last permanently until manually deleted from the database.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q101",
    "page": 101,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Blade file is named resources/views/about.blade.php. Which view call is appropriate?",
    "options": [
      "return public_view('about');",
      "return route('about');",
      "return blade('about.blade.php');",
      "return view('about');"
    ],
    "correct_answers": [
      "return view('about');"
    ]
  },
  {
    "id": "q102",
    "page": 102,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Migrations help define database tables in code.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q103",
    "page": 103,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Laravel file commonly stores web route definitions?",
    "options": [
      "routes/web.php",
      "database/web.php",
      "resources/views/routes.php",
      "app/Models/web.php"
    ],
    "correct_answers": [
      "routes/web.php"
    ]
  },
  {
    "id": "q104",
    "page": 104,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Laravel's .env file is used for environment-specific settings.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q105",
    "page": 105,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which command runs pending Laravel migrations?",
    "options": [
      "php artisan make:view",
      "composer migrate-now",
      "php artisan db:blade",
      "php artisan migrate"
    ],
    "correct_answers": [
      "php artisan migrate"
    ]
  },
  {
    "id": "q106",
    "page": 106,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which schema statement would add a string name column inside a migration?",
    "options": [
      "Column::stringName();",
      "$table->nameString();",
      "$schema->name('string');",
      "$table->string('name');"
    ],
    "correct_answers": [
      "$table->string('name');"
    ]
  },
  {
    "id": "q107",
    "page": 107,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Eloquent query retrieves tasks where status is done?",
    "options": [
      "Task::status('done')->all();",
      "Task::filterDone();",
      "Task::get('status', 'done');",
      "Task::where('status', 'done')->get();"
    ],
    "correct_answers": [
      "Task::where('status', 'done')->get();"
    ]
  },
  {
    "id": "q108",
    "page": 108,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Laravel and CodeIgniter have exactly the same folder structure and syntax.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q109",
    "page": 109,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should students compare Eloquent with CodeIgniter Models?",
    "options": [
      "To replace SQL injection concepts.",
      "To see how both centralize data access while using different syntax.",
      "To avoid learning controllers.",
      "To prove one framework does not use databases."
    ],
    "correct_answers": [
      "To see how both centralize data access while using different syntax."
    ]
  },
  {
    "id": "q110",
    "page": 110,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is Blade?",
    "options": [
      "A database migration tool only.",
      "A password hashing package.",
      "A route placeholder.",
      "Laravel's templating engine for views."
    ],
    "correct_answers": [
      "Laravel's templating engine for views."
    ]
  },
  {
    "id": "q111",
    "page": 111,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Adds sample or starting data"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Seeder",
        "answer": "Adds sample or starting data"
      }
    ]
  },
  {
    "id": "q112",
    "page": 112,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why are migrations useful when working in a team?",
    "options": [
      "They remove the need for controllers.",
      "They make database structure changes repeatable and shareable.",
      "They automatically write every view.",
      "They hide all model code."
    ],
    "correct_answers": [
      "They make database structure changes repeatable and shareable."
    ]
  },
  {
    "id": "q113",
    "page": 113,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which command creates a model with a migration in many Laravel versions?",
    "options": [
      "php artisan create:db Product",
      "php artisan make:model Product -m",
      "composer make Product migration",
      "php artisan model Product --view"
    ],
    "correct_answers": [
      "php artisan make:model Product -m"
    ]
  },
  {
    "id": "q114",
    "page": 114,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which folder commonly stores Laravel Blade view files?",
    "options": [
      "app/Controllers",
      "routes/views",
      "public/controllers",
      "resources/views"
    ],
    "correct_answers": [
      "resources/views"
    ]
  },
  {
    "id": "q115",
    "page": 115,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which method retrieves one Eloquent record by primary key?",
    "options": [
      "Task::row($id)",
      "Task::getOne($id)",
      "Task::primary($id)",
      "Task::find($id)"
    ],
    "correct_answers": [
      "Task::find($id)"
    ]
  },
  {
    "id": "q116",
    "page": 116,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which command is commonly used to create a Laravel controller?",
    "options": [
      "php artisan make:controller PageController",
      "php blade:controller PageController",
      "php artisan new:view PageController",
      "composer controller PageController"
    ],
    "correct_answers": [
      "php artisan make:controller PageController"
    ]
  },
  {
    "id": "q117",
    "page": 117,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which practice makes a Laravel demo easier for students to trace?",
    "options": [
      "Avoid showing the route file.",
      "Put all code into one Blade file.",
      "Use named files, simple routes, and small controller methods connected to visible Blade output.",
      "Use random class names unrelated to pages."
    ],
    "correct_answers": [
      "Use named files, simple routes, and small controller methods connected to visible Blade output."
    ]
  },
  {
    "id": "q118",
    "page": 118,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Laravel folder contains application classes such as controllers and models?",
    "options": [
      "public",
      "storage/logs only",
      "vendor/bin",
      "app"
    ],
    "correct_answers": [
      "app"
    ]
  },
  {
    "id": "q119",
    "page": 119,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Seeders are used to populate sample or starting data.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q120",
    "page": 120,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is Eloquent in Laravel?",
    "options": [
      "A route placeholder.",
      "Laravel's CSS compiler.",
      "A mail server setting.",
      "Laravel's ORM for working with database records as model objects."
    ],
    "correct_answers": [
      "Laravel's ORM for working with database records as model objects."
    ]
  },
  {
    "id": "q121",
    "page": 121,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which comparison between CodeIgniter and Laravel is accurate for beginners?",
    "options": [
      "Only Laravel can render HTML.",
      "Both can use MVC-like organization, routes, controllers, and views.",
      "Laravel cannot use controllers.",
      "CodeIgniter has no routes."
    ],
    "correct_answers": [
      "Both can use MVC-like organization, routes, controllers, and views."
    ]
  },
  {
    "id": "q122",
    "page": 122,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which command-line tool is used for many Laravel project tasks such as serving the app and creating controllers?",
    "options": [
      "Artisan",
      "Breeze",
      "Composer",
      "Blade"
    ],
    "correct_answers": [
      "Artisan"
    ]
  },
  {
    "id": "q123",
    "page": 123,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Laravel templating engine"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Blade",
        "answer": "Laravel templating engine"
      }
    ]
  },
  {
    "id": "q124",
    "page": 124,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Defines database structure changes in code"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Migration",
        "answer": "Defines database structure changes in code"
      }
    ]
  },
  {
    "id": "q125",
    "page": 125,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which controller-to-view line correctly passes tasks to a Blade view?",
    "options": [
      "return routes('tasks', $tasks);",
      "return blade('tasks.index', $tasks->view());",
      "return Task::view($tasks);",
      "return view('tasks.index', ['tasks' => $tasks]);"
    ],
    "correct_answers": [
      "return view('tasks.index', ['tasks' => $tasks]);"
    ]
  },
  {
    "id": "q126",
    "page": 126,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which syntax outputs an escaped variable in a Blade view?",
    "options": [
      "<% $name %>",
      "[[ $name ]]",
      "{{ $name }}",
      "<?= raw($name) ?>"
    ],
    "correct_answers": [
      "{{ $name }}"
    ]
  },
  {
    "id": "q127",
    "page": 127,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Blade files are usually stored in resources/views.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q128",
    "page": 128,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller method can return a Blade view using return view(...).",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q129",
    "page": 129,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Laravel command-line tool"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Artisan",
        "answer": "Laravel command-line tool"
      }
    ]
  },
  {
    "id": "q130",
    "page": 130,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should seeders be used in teaching database-backed pages?",
    "options": [
      "They disable validation.",
      "They turn Blade views into controllers.",
      "They create sessions automatically.",
      "They provide predictable sample data for demonstrations and testing."
    ],
    "correct_answers": [
      "They provide predictable sample data for demonstrations and testing."
    ]
  },
  {
    "id": "q131",
    "page": 131,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What is Laravel's command-line tool called?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Artisan",
      "artisan"
    ]
  },
  {
    "id": "q132",
    "page": 132,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which method retrieves all rows represented by an Eloquent model?",
    "options": [
      "Task::everyRow()",
      "Task::findAll()",
      "Task::all()",
      "Task::selectAllRows()"
    ],
    "correct_answers": [
      "Task::all()"
    ]
  },
  {
    "id": "q133",
    "page": 133,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The public folder should contain all application controllers and models.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q134",
    "page": 134,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Represents a database-backed entity"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Eloquent Model",
        "answer": "Represents a database-backed entity"
      }
    ]
  },
  {
    "id": "q135",
    "page": 135,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A query uses User::where('role', 'admin')->orderBy('name')->get(). What does the chain do?",
    "options": [
      "Creates a new migration.",
      "Sends an email to every admin.",
      "Filters admin users and sorts them by name.",
      "Stores role in the session."
    ],
    "correct_answers": [
      "Filters admin users and sorts them by name."
    ]
  },
  {
    "id": "q136",
    "page": 136,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the primary purpose of the .env file in Laravel?",
    "options": [
      "To list every Blade directive.",
      "To store environment-specific configuration values.",
      "To replace composer.json.",
      "To hold controller source code."
    ],
    "correct_answers": [
      "To store environment-specific configuration values."
    ]
  },
  {
    "id": "q137",
    "page": 137,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should route-controller-view flow be kept clear in Laravel?",
    "options": [
      "It removes the need for PHP.",
      "It forces every page to use a database.",
      "It helps students trace how a URL becomes a response.",
      "It disables errors automatically."
    ],
    "correct_answers": [
      "It helps students trace how a URL becomes a response."
    ]
  },
  {
    "id": "q138",
    "page": 138,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A route should display a welcome page using a controller method. Which route shape is appropriate?",
    "options": [
      "Route::model('/welcome', 'welcome');",
      "Controller::route('welcome');",
      "Route::get('/welcome', [PageController::class, 'welcome']);",
      "Blade::get('/welcome');"
    ],
    "correct_answers": [
      "Route::get('/welcome', [PageController::class, 'welcome']);"
    ]
  },
  {
    "id": "q139",
    "page": 139,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A student places controller files inside public so they are easy to find. What is the issue?",
    "options": [
      "Artisan will convert them automatically.",
      "Laravel requires all controllers in public.",
      "Blade cannot call controllers unless public.",
      "Application source should remain outside the public web root."
    ],
    "correct_answers": [
      "Application source should remain outside the public web root."
    ]
  },
  {
    "id": "q140",
    "page": 140,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why does Laravel use the public folder as the web-accessible entry point?",
    "options": [
      "To store database passwords in public.",
      "To replace the need for routes.",
      "To make every PHP file downloadable.",
      "To expose only public assets and the front controller, not the whole application source."
    ],
    "correct_answers": [
      "To expose only public assets and the front controller, not the whole application source."
    ]
  },
  {
    "id": "q141",
    "page": 141,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The .env file commonly stores Laravel database connection settings.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q142",
    "page": 142,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Task::all() retrieves only one row by primary key.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q143",
    "page": 143,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A model has protected $fillable = ['title']; but a controller tries to mass assign status too. What is most likely?",
    "options": [
      "The route becomes invalid.",
      "Laravel creates the status column automatically.",
      "The status value is not mass assigned because it is not fillable.",
      "Blade saves the status instead."
    ],
    "correct_answers": [
      "The status value is not mass assigned because it is not fillable."
    ]
  },
  {
    "id": "q144",
    "page": 144,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A team edits production tables manually but never updates migrations. What is the long-term issue?",
    "options": [
      "The code no longer documents the expected database structure.",
      "Laravel will stop rendering all Blade files.",
      "Users cannot log out.",
      "Artisan cannot create controllers."
    ],
    "correct_answers": [
      "The code no longer documents the expected database structure."
    ]
  },
  {
    "id": "q145",
    "page": 145,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A route returns view('pages.about'), but the file is saved as resources/views/about.blade.php. What is the likely problem?",
    "options": [
      "The .env file is missing a view name.",
      "Blade cannot show static pages.",
      "The route must use POST.",
      "The view path and folder structure do not match."
    ],
    "correct_answers": [
      "The view path and folder structure do not match."
    ]
  },
  {
    "id": "q146",
    "page": 146,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "php artisan serve can start a local Laravel development server.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q147",
    "page": 147,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Laravel feature defines database tables in code?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Migration"
    ]
  },
  {
    "id": "q148",
    "page": 148,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Blade view shows Undefined variable $tasks after the controller retrieved records. What should be checked first?",
    "options": [
      "Whether the public folder stores the model.",
      "Whether every route uses POST.",
      "Whether migrations were named in uppercase.",
      "Whether the controller passed a tasks key to the view."
    ],
    "correct_answers": [
      "Whether the controller passed a tasks key to the view."
    ]
  },
  {
    "id": "q149",
    "page": 149,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the purpose of a Laravel migration?",
    "options": [
      "To render a Blade template.",
      "To version and define database structure in code.",
      "To replace all models.",
      "To send email automatically."
    ],
    "correct_answers": [
      "To version and define database structure in code."
    ]
  },
  {
    "id": "q150",
    "page": 150,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Laravel file commonly contains database connection values such as DB_DATABASE and DB_USERNAME?",
    "options": [
      "resources/views/db.blade.php",
      "app/Http/Kernel.php",
      ".env",
      "routes/web.php"
    ],
    "correct_answers": [
      ".env"
    ]
  },
  {
    "id": "q151",
    "page": 151,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which resource controller method usually displays a list of records?",
    "options": [
      "create",
      "index",
      "store",
      "destroy"
    ],
    "correct_answers": [
      "index"
    ]
  },
  {
    "id": "q152",
    "page": 152,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "old() can help restore user input after validation failure.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q153",
    "page": 153,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Image resizing or cropping can help keep uploaded avatars visually consistent.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q154",
    "page": 154,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "SMTP settings are commonly stored in environment configuration.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q155",
    "page": 155,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Blade directive is commonly used to spoof PATCH in an HTML form?",
    "options": [
      "@verb('PATCH')",
      "@patchRoute",
      "@method('PATCH')",
      "@fake('POST')"
    ],
    "correct_answers": [
      "@method('PATCH')"
    ]
  },
  {
    "id": "q156",
    "page": 156,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The index method usually displays a list of resource records.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q157",
    "page": 157,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which call stores an uploaded file on Laravel's public disk?",
    "options": [
      "Storage::uploadBlade('avatar');",
      "$file->moveToEnv('public');",
      "$request->file('avatar')->store('avatars', 'public');",
      "$request->avatar->savePublicRoute();"
    ],
    "correct_answers": [
      "$request->file('avatar')->store('avatars', 'public');"
    ]
  },
  {
    "id": "q158",
    "page": 158,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Laravel method validates request input inside a controller?",
    "options": [
      "$request->checkRules([...])",
      "$request->formRules([...])",
      "$request->safeOnly([...])",
      "$request->validate([...])"
    ],
    "correct_answers": [
      "$request->validate([...])"
    ]
  },
  {
    "id": "q159",
    "page": 159,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A DELETE form in Blade for a resource route should include what method spoofing directive?",
    "options": [
      "@deleteRoute",
      "@method('DELETE')",
      "@destroyOnly",
      "@csrf('DELETE')"
    ],
    "correct_answers": [
      "@method('DELETE')"
    ]
  },
  {
    "id": "q160",
    "page": 160,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "HTML forms support PATCH directly without method spoofing in Laravel.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q161",
    "page": 161,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the purpose of logout in a Laravel authenticated application?",
    "options": [
      "End the user's authenticated session.",
      "Run all migrations.",
      "Delete every product.",
      "Create a new Mailable."
    ],
    "correct_answers": [
      "End the user's authenticated session."
    ]
  },
  {
    "id": "q162",
    "page": 162,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Adds CSRF protection to a form"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "@csrf",
        "answer": "Adds CSRF protection to a form"
      }
    ]
  },
  {
    "id": "q163",
    "page": 163,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which workflow is strongest for uploaded images?",
    "options": [
      "Validate the file, generate/store a safe path, prepare display size if needed, then save the path.",
      "Store files inside routes/web.php.",
      "Display temporary upload paths directly.",
      "Save the original file name first, validate later."
    ],
    "correct_answers": [
      "Validate the file, generate/store a safe path, prepare display size if needed, then save the path."
    ]
  },
  {
    "id": "q164",
    "page": 164,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which resource controller method usually saves a newly submitted record?",
    "options": [
      "create",
      "store",
      "show",
      "edit"
    ],
    "correct_answers": [
      "store"
    ]
  },
  {
    "id": "q165",
    "page": 165,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A student saves uploaded images before validation. What is the best correction?",
    "options": [
      "Use GET for the upload route.",
      "Store the file first to see if it is dangerous.",
      "Place the file path inside @csrf.",
      "Validate type and size before storing the file."
    ],
    "correct_answers": [
      "Validate type and size before storing the file."
    ]
  },
  {
    "id": "q166",
    "page": 166,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "$request->validate() redirects back with errors when validation fails in typical web requests.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q167",
    "page": 167,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What middleware commonly protects routes from unauthenticated users?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "auth"
    ]
  },
  {
    "id": "q168",
    "page": 168,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Provides guided authentication scaffolding"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Breeze",
        "answer": "Provides guided authentication scaffolding"
      }
    ]
  },
  {
    "id": "q169",
    "page": 169,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The original uploaded filename is always safe to store and reuse.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q170",
    "page": 170,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Blade directive adds CSRF protection to forms?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "@csrf",
      "csrf"
    ]
  },
  {
    "id": "q171",
    "page": 171,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Laravel upload example prepares images using an image package before saving the display path. What is the main purpose?",
    "options": [
      "To disable validation.",
      "To bypass storage:link.",
      "To keep displayed avatars or product images at predictable dimensions.",
      "To turn images into routes."
    ],
    "correct_answers": [
      "To keep displayed avatars or product images at predictable dimensions."
    ]
  },
  {
    "id": "q172",
    "page": 172,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What does old('title') help with in a Blade form?",
    "options": [
      "Restoring previous input after validation fails.",
      "Deleting old records.",
      "Creating a migration.",
      "Encrypting the title field."
    ],
    "correct_answers": [
      "Restoring previous input after validation fails."
    ]
  },
  {
    "id": "q173",
    "page": 173,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Laravel feature is commonly used to build an email message class?",
    "options": [
      "Migration",
      "Blade route",
      "Seeder",
      "Mailable"
    ],
    "correct_answers": [
      "Mailable"
    ]
  },
  {
    "id": "q174",
    "page": 174,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Generates standard resource routes"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "Route::resource",
        "answer": "Generates standard resource routes"
      }
    ]
  },
  {
    "id": "q175",
    "page": 175,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is a Form Request class useful for?",
    "options": [
      "Sending email without configuration.",
      "Creating session data automatically.",
      "Moving longer validation rules out of the controller.",
      "Replacing every Blade file."
    ],
    "correct_answers": [
      "Moving longer validation rules out of the controller."
    ]
  },
  {
    "id": "q176",
    "page": 176,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A resource controller contains very long repeated validation code in store and update. What improvement should be considered?",
    "options": [
      "Rename index to validate.",
      "Put validation in the email Blade file.",
      "Move shared validation rules into a Form Request or reusable method.",
      "Remove validation entirely."
    ],
    "correct_answers": [
      "Move shared validation rules into a Form Request or reusable method."
    ]
  },
  {
    "id": "q177",
    "page": 177,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The image validation rule is useful for uploads that should be images.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q178",
    "page": 178,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Laravel edit form submits to update an existing task. Which method spoofing directive fits a PATCH route?",
    "options": [
      "@validate('PATCH')",
      "@csrf('PATCH')",
      "@route('PATCH')",
      "@method('PATCH')"
    ],
    "correct_answers": [
      "@method('PATCH')"
    ]
  },
  {
    "id": "q179",
    "page": 179,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What does a Laravel resource controller organize?",
    "options": [
      "Standard CRUD methods such as index, create, store, show, edit, update, and destroy.",
      "Only database seeders.",
      "Only SMTP settings.",
      "Only Blade components."
    ],
    "correct_answers": [
      "Standard CRUD methods such as index, create, store, show, edit, update, and destroy."
    ]
  },
  {
    "id": "q180",
    "page": 180,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should email content be designed responsibly?",
    "options": [
      "Every CRUD action must send ten emails.",
      "Notifications should be useful, accurate, and not spam users with unnecessary messages.",
      "HTML emails should replace authentication.",
      "Emails must contain database passwords."
    ],
    "correct_answers": [
      "Notifications should be useful, accurate, and not spam users with unnecessary messages."
    ]
  },
  {
    "id": "q181",
    "page": 181,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why might a teacher show both inline validation and Form Request validation?",
    "options": [
      "To help students see that rules can start in controllers and later move into a cleaner request class.",
      "To remove route names.",
      "To avoid using Blade.",
      "To show two unrelated frameworks."
    ],
    "correct_answers": [
      "To help students see that rules can start in controllers and later move into a cleaner request class."
    ]
  },
  {
    "id": "q182",
    "page": 182,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "When should an email notification be sent in a POS-style workflow?",
    "options": [
      "On every page refresh.",
      "Only when routes fail.",
      "Before validation regardless of input.",
      "After a meaningful trigger such as a completed sale or important account event."
    ],
    "correct_answers": [
      "After a meaningful trigger such as a completed sale or important account event."
    ]
  },
  {
    "id": "q183",
    "page": 183,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Mailable can represent the content and structure of an email message.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q184",
    "page": 184,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which resource controller method usually applies changes to an existing record?",
    "options": [
      "create",
      "update",
      "mail",
      "index"
    ],
    "correct_answers": [
      "update"
    ]
  },
  {
    "id": "q185",
    "page": 185,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Route::resource can generate standard CRUD routes for a controller.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q186",
    "page": 186,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A form has a file input but no enctype=\"multipart/form-data\". What is likely?",
    "options": [
      "The route will become GET.",
      "Laravel will create the file automatically.",
      "The file bytes will not be submitted correctly.",
      "The controller will turn into a Form Request."
    ],
    "correct_answers": [
      "The file bytes will not be submitted correctly."
    ]
  },
  {
    "id": "q187",
    "page": 187,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Protected routes should depend only on hidden navigation links.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q188",
    "page": 188,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Spoofs an HTTP verb for an update form"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "@method('PATCH')",
        "answer": "Spoofs an HTTP verb for an update form"
      }
    ]
  },
  {
    "id": "q189",
    "page": 189,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which file typically stores SMTP-related environment variables?",
    "options": [
      "routes/web.php",
      "resources/views/mail.php",
      "database/migrations.php",
      ".env"
    ],
    "correct_answers": [
      ".env"
    ]
  },
  {
    "id": "q190",
    "page": 190,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Laravel app sends email correctly locally but fails in another environment. What should be checked first?",
    "options": [
      "Whether index() is renamed.",
      "Whether every controller extends Model.",
      "SMTP/.env mail settings for that environment.",
      "Whether the user uploaded an avatar."
    ],
    "correct_answers": [
      "SMTP/.env mail settings for that environment."
    ]
  },
  {
    "id": "q191",
    "page": 191,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which final-module workflow best demonstrates integration?",
    "options": [
      "Mail replaces controllers and authentication.",
      "Blade sends email without routes or controllers.",
      "Breeze creates database tables for products only.",
      "Resource routes and controllers manage records, auth protects pages, and mail sends a notification after a meaningful event."
    ],
    "correct_answers": [
      "Resource routes and controllers manage records, auth protects pages, and mail sends a notification after a meaningful event."
    ]
  },
  {
    "id": "q192",
    "page": 192,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which route declaration commonly creates a full set of CRUD routes for a resource?",
    "options": [
      "Route::mail('products');",
      "Route::resource('products', ProductController::class);",
      "Route::crudOnly('products');",
      "Resource::controller('products');"
    ],
    "correct_answers": [
      "Route::resource('products', ProductController::class);"
    ]
  },
  {
    "id": "q193",
    "page": 193,
    "category": "Web System Technologies",
    "type": "matching",
    "question": "",
    "options": [
      "Protects routes from unauthenticated access"
    ],
    "correct_answers": [],
    "pairs": [
      {
        "prompt": "auth middleware",
        "answer": "Protects routes from unauthenticated access"
      }
    ]
  },
  {
    "id": "q194",
    "page": 194,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "storage:link exposes files from the public disk through a public storage path.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q195",
    "page": 195,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Laravel helper restores previous input after validation failure?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "old()",
      "old"
    ]
  },
  {
    "id": "q196",
    "page": 196,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "@csrf should be included in Laravel forms that submit POST, PATCH, PUT, or DELETE requests.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q197",
    "page": 197,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which facade is commonly used to send mail in Laravel examples?",
    "options": [
      "Route",
      "Mail",
      "Schema",
      "StorageOnly"
    ],
    "correct_answers": [
      "Mail"
    ]
  },
  {
    "id": "q198",
    "page": 198,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is Laravel Breeze commonly used for in this course context?",
    "options": [
      "A replacement for SMTP.",
      "A guided authentication starter kit.",
      "A database seeder generator only.",
      "An image resizing library."
    ],
    "correct_answers": [
      "A guided authentication starter kit."
    ]
  },
  {
    "id": "q199",
    "page": 199,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What starter kit is used for guided Laravel authentication in the module?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Breeze"
    ]
  },
  {
    "id": "q200",
    "page": 200,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Laravel route helper creates standard CRUD routes for a controller?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Route::resource",
      "Route::resource()",
      "resource"
    ]
  },
  {
    "id": "q201",
    "page": 201,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which folder in a CodeIgniter 4 project contains the application's controllers, models, and views?",
    "options": [
      "app",
      "writable",
      "system",
      "public"
    ],
    "correct_answers": [
      "app"
    ]
  },
  {
    "id": "q202",
    "page": 202,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A team stores database passwords directly inside a Model's PHP file instead of in .env. Why is this a weaker practice?",
    "options": [
      "It causes Query Builder to stop functioning",
      "Models cannot technically contain string values",
      "PHP files cannot store passwords longer than 8 characters",
      "Credentials committed inside code are more likely to be exposed and are harder to change per environment than values kept in .env"
    ],
    "correct_answers": [
      "Credentials committed inside code are more likely to be exposed and are harder to change per environment than values kept in .env"
    ]
  },
  {
    "id": "q203",
    "page": 203,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What term refers to the practice of dividing an application into Model, View, and Controller layers, each with a distinct responsibility?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "MVC (Model-View-Controller)",
      "MVC",
      "Model-View-Controller"
    ]
  },
  {
    "id": "q204",
    "page": 204,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer renames a View file from about.php to About.php on a case-sensitive server, but the controller still calls view('about'). What will most likely happen?",
    "options": [
      "Nothing changes; CodeIgniter ignores case",
      "The Model will regenerate the file",
      "The page will likely fail to load because the filename case no longer matches",
      "The route will automatically update"
    ],
    "correct_answers": [
      "The page will likely fail to load because the filename case no longer matches"
    ]
  },
  {
    "id": "q205",
    "page": 205,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Two developers debate whether to use (:num) or (:any) for a route capturing a task ID. Why might (:num) be the better choice?",
    "options": [
      "(:num) restricts the segment to digits only, preventing obviously invalid IDs like text from reaching the controller",
      "(:num) allows special characters that (:any) does not",
      "(:num) runs faster in every situation",
      "(:any) is deprecated in CodeIgniter 4"
    ],
    "correct_answers": [
      "(:num) restricts the segment to digits only, preventing obviously invalid IDs like text from reaching the controller"
    ]
  },
  {
    "id": "q206",
    "page": 206,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why is using CodeIgniter's Query Builder generally considered safer than concatenating raw SQL strings with user input?",
    "options": [
      "Raw SQL cannot retrieve more than one row",
      "Query Builder automatically escapes values, reducing the risk of SQL injection",
      "Query Builder is faster to type",
      "Query Builder does not require a database connection"
    ],
    "correct_answers": [
      "Query Builder automatically escapes values, reducing the risk of SQL injection"
    ]
  },
  {
    "id": "q207",
    "page": 207,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why would skipping the Model layer and querying the database directly inside a View be considered bad practice?",
    "options": [
      "It would make the page load faster",
      "Views cannot technically connect to a database in CodeIgniter",
      "It breaks the separation of concerns central to MVC, mixing data access with presentation and making the code harder to maintain",
      "It is not possible for PHP to run database queries inside a .php file"
    ],
    "correct_answers": [
      "It breaks the separation of concerns central to MVC, mixing data access with presentation and making the code harder to maintain"
    ]
  },
  {
    "id": "q208",
    "page": 208,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The Model layer in MVC is responsible for rendering the final HTML sent to the browser.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q209",
    "page": 209,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The uploaded file's original name should always be trusted as the final server filename.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q210",
    "page": 210,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer stores the full password hash and user role in session after login. What should be evaluated?",
    "options": [
      "Whether views can run without controllers.",
      "Whether the public folder should store controllers.",
      "Whether only necessary, non-sensitive session data is stored.",
      "Whether sessions can replace all database queries."
    ],
    "correct_answers": [
      "Whether only necessary, non-sensitive session data is stored."
    ]
  },
  {
    "id": "q211",
    "page": 211,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What CodeIgniter feature is used for temporary messages such as 'Login successful'?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Flash data"
    ]
  },
  {
    "id": "q212",
    "page": 212,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why is a random server filename safer than using the uploaded file's original name?",
    "options": [
      "It removes the need for file validation.",
      "It makes images larger.",
      "It automatically compresses the file.",
      "It reduces name collisions and avoids trusting user-supplied filenames."
    ],
    "correct_answers": [
      "It reduces name collisions and avoids trusting user-supplied filenames."
    ]
  },
  {
    "id": "q213",
    "page": 213,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which CodeIgniter helper function is commonly placed inside a form to include CSRF protection?",
    "options": [
      "csrf_token()",
      "csrf_field()",
      "protect_form()",
      "csrf_input_only()"
    ],
    "correct_answers": [
      "csrf_field()"
    ]
  },
  {
    "id": "q214",
    "page": 214,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should passwords be verified using a password-checking function rather than comparing plain text?",
    "options": [
      "Secure verification works with hashed passwords instead of exposing raw passwords.",
      "It removes the need for login forms.",
      "Plain text comparison is slower in every case.",
      "It turns sessions into database tables."
    ],
    "correct_answers": [
      "Secure verification works with hashed passwords instead of exposing raw passwords."
    ]
  },
  {
    "id": "q215",
    "page": 215,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which line is a reasonable way to set session data in CodeIgniter?",
    "options": [
      "view()->set('login');",
      "session()->set(['isLoggedIn' => true]);",
      "$routes->setSession(true);",
      "$model->session('on');"
    ],
    "correct_answers": [
      "session()->set(['isLoggedIn' => true]);"
    ]
  },
  {
    "id": "q216",
    "page": 216,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which line is a reasonable way to remove all authentication session data on logout?",
    "options": [
      "session()->destroy();",
      "$model->dropSessionTable();",
      "$routes->deleteAll();",
      "view('logout')->erase();"
    ],
    "correct_answers": [
      "session()->destroy();"
    ]
  },
  {
    "id": "q217",
    "page": 217,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What should a controller check before showing a protected page?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Session/authentication state",
      "session",
      "authentication",
      "Session",
      "Authentication"
    ]
  },
  {
    "id": "q218",
    "page": 218,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which validation rule set best restricts an uploaded avatar to JPG or PNG images no larger than 2 MB?",
    "options": [
      "required|min_length[2]",
      "is_unique[avatar]",
      "uploaded[avatar]|max_size[avatar,2048]|mime_in[avatar,image/jpg,image/jpeg,image/png]",
      "valid_email|permit_empty"
    ],
    "correct_answers": [
      "uploaded[avatar]|max_size[avatar,2048]|mime_in[avatar,image/jpg,image/jpeg,image/png]"
    ]
  },
  {
    "id": "q219",
    "page": 219,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which approach is best when a real system should avoid permanently deleting user accounts?",
    "options": [
      "Use an archive or deactivation status when possible.",
      "Remove validation rules for delete routes.",
      "Store deleted records in the view file.",
      "Run delete() through a GET link."
    ],
    "correct_answers": [
      "Use an archive or deactivation status when possible."
    ]
  },
  {
    "id": "q220",
    "page": 220,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A developer changes .env but Laravel still uses old configuration values. What might be needed in some situations?",
    "options": [
      "Rename every controller.",
      "Clear cached configuration.",
      "Delete the routes folder.",
      "Move views into public."
    ],
    "correct_answers": [
      "Clear cached configuration."
    ]
  },
  {
    "id": "q221",
    "page": 221,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Blade's {{ }} syntax outputs escaped content.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q222",
    "page": 222,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Laravel commonly stores web routes in routes/web.php.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q223",
    "page": 223,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What is Laravel's templating engine called?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Blade"
    ]
  },
  {
    "id": "q224",
    "page": 224,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the purpose of a seeder?",
    "options": [
      "To display validation errors.",
      "To populate a database table with sample or starting data.",
      "To protect a route from guests.",
      "To resize uploaded images."
    ],
    "correct_answers": [
      "To populate a database table with sample or starting data."
    ]
  },
  {
    "id": "q225",
    "page": 225,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Eloquent models represent database-backed entities in Laravel.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q226",
    "page": 226,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Blade view should normally perform all database queries directly.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q227",
    "page": 227,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which approach is best for a repeatable classroom demo database?",
    "options": [
      "Tell students to invent any table names.",
      "Create migrations and seeders so each student can rebuild the same structure and data.",
      "Store all sample rows in a Blade comment.",
      "Skip the database until the final project."
    ],
    "correct_answers": [
      "Create migrations and seeders so each student can rebuild the same structure and data."
    ]
  },
  {
    "id": "q228",
    "page": 228,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "When should a teacher emphasize Artisan commands in Module 5?",
    "options": [
      "Only when writing SQL queries manually.",
      "When showing repeatable project tasks like serving the app or generating a controller.",
      "Never, because Laravel does not use CLI tools.",
      "Only after authentication is complete."
    ],
    "correct_answers": [
      "When showing repeatable project tasks like serving the app or generating a controller."
    ]
  },
  {
    "id": "q229",
    "page": 229,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "$fillable controls which fields may be mass-assigned.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q230",
    "page": 230,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which property is commonly used in an Eloquent model to allow mass assignment for selected columns?",
    "options": [
      "$columnsAllowed",
      "$tableOnly",
      "$fillable",
      "$massRoutes"
    ],
    "correct_answers": [
      "$fillable"
    ]
  },
  {
    "id": "q231",
    "page": 231,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "When replacing an uploaded file, why should the old file be deleted carefully?",
    "options": [
      "To avoid orphaned files while not deleting the old file before the replacement succeeds.",
      "To skip validation.",
      "To remove the route file.",
      "To force the database to rebuild."
    ],
    "correct_answers": [
      "To avoid orphaned files while not deleting the old file before the replacement succeeds."
    ]
  },
  {
    "id": "q232",
    "page": 232,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which validation rule confirms an uploaded file is an image?",
    "options": [
      "mime_safe",
      "picture_only",
      "image",
      "file_image"
    ],
    "correct_answers": [
      "image"
    ]
  },
  {
    "id": "q233",
    "page": 233,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should protected pages be guarded on the server side and not only hidden from menus?",
    "options": [
      "Blade disables URLs automatically.",
      "Menus cannot contain links.",
      "Users can manually enter URLs, so the route/controller must still enforce access.",
      "SMTP requires hidden menus."
    ],
    "correct_answers": [
      "Users can manually enter URLs, so the route/controller must still enforce access."
    ]
  },
  {
    "id": "q234",
    "page": 234,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Blade directive should be included in a POST form to protect against CSRF attacks?",
    "options": [
      "@csrf",
      "@postonly",
      "@tokenless",
      "@safeform"
    ],
    "correct_answers": [
      "@csrf"
    ]
  },
  {
    "id": "q235",
    "page": 235,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which Blade directive displays logic only when a specific field has a validation error?",
    "options": [
      "@error('field')",
      "@invalidOnly",
      "@showError",
      "@failed('field')"
    ],
    "correct_answers": [
      "@error('field')"
    ]
  },
  {
    "id": "q236",
    "page": 236,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which validation rule limits a file to about 2 MB?",
    "options": [
      "max:2048",
      "limit:2000mb",
      "size:2gb",
      "file_max:2"
    ],
    "correct_answers": [
      "max:2048"
    ]
  },
  {
    "id": "q237",
    "page": 237,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Breeze is commonly used as a guided Laravel authentication starter.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q238",
    "page": 238,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which resource controller method usually shows an edit form for an existing record?",
    "options": [
      "edit",
      "index",
      "destroy",
      "store"
    ],
    "correct_answers": [
      "edit"
    ]
  },
  {
    "id": "q239",
    "page": 239,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which middleware commonly protects Laravel routes so only logged-in users can access them?",
    "options": [
      "seed",
      "auth",
      "mail",
      "blade"
    ],
    "correct_answers": [
      "auth"
    ]
  },
  {
    "id": "q240",
    "page": 240,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why are named resource routes helpful in Blade views?",
    "options": [
      "They remove the need for controllers.",
      "They automatically validate email.",
      "They let forms and links refer to route names instead of hardcoded URLs.",
      "They disable authentication."
    ],
    "correct_answers": [
      "They let forms and links refer to route names instead of hardcoded URLs."
    ]
  },
  {
    "id": "q241",
    "page": 241,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "It is possible for a single CodeIgniter controller to have multiple methods, each handling a different route.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q242",
    "page": 242,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Once a route is defined, visiting a matching URL will always run the associated controller method, regardless of whether that method actually exists.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q243",
    "page": 243,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "findAll() returns only the first matching record from a table.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q244",
    "page": 244,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "The public folder should contain the application's business logic, including all Models.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "False"
    ]
  },
  {
    "id": "q245",
    "page": 245,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Model needs to only allow updates to the 'title' and 'status' fields, not 'created_at'. Which property correctly enforces this?",
    "options": [
      "protected $table = ['title', 'status'];",
      "protected $primaryKey = ['title', 'status'];",
      "protected $allowedFields = ['title', 'status'];",
      "protected $readOnly = ['title', 'status'];"
    ],
    "correct_answers": [
      "protected $allowedFields = ['title', 'status'];"
    ]
  },
  {
    "id": "q246",
    "page": 246,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A model defines protected $allowedFields = ['title', 'status'];, but a controller attempts to insert a record with a description field as well. What will most likely happen?",
    "options": [
      "CodeIgniter automatically adds description to $allowedFields",
      "An exception is always thrown, halting the application",
      "The description value is silently ignored because it is not in $allowedFields",
      "The entire insert operation succeeds, including description"
    ],
    "correct_answers": [
      "The description value is silently ignored because it is not in $allowedFields"
    ]
  },
  {
    "id": "q247",
    "page": 247,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A page successfully saves a customer but displays a blank list afterward. The controller calls return view('customers/index') without passing records. What should be checked first?",
    "options": [
      "Whether the CSS file has a body tag.",
      "Whether the public folder was renamed to app.",
      "Whether customer data is retrieved and passed to the view.",
      "Whether the image upload folder exists."
    ],
    "correct_answers": [
      "Whether customer data is retrieved and passed to the view."
    ]
  },
  {
    "id": "q248",
    "page": 248,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which CodeIgniter service is commonly used to access session functionality?",
    "options": [
      "view()",
      "session()",
      "model()",
      "service('routes')"
    ],
    "correct_answers": [
      "session()"
    ]
  },
  {
    "id": "q249",
    "page": 249,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What is the main purpose of logout?",
    "options": [
      "To insert a database row.",
      "To change the public folder.",
      "To create a new user record.",
      "To remove the user's authenticated session state."
    ],
    "correct_answers": [
      "To remove the user's authenticated session state."
    ]
  },
  {
    "id": "q250",
    "page": 250,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What Laravel feature populates sample database records?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Seeder"
    ]
  },
  {
    "id": "q251",
    "page": 251,
    "category": "Web System Technologies",
    "type": "text_input",
    "question": "What ORM is built into Laravel for model-based database work?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Eloquent"
    ]
  },
  {
    "id": "q252",
    "page": 252,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Which command starts a local Laravel development server?",
    "options": [
      "composer run view",
      "artisan public",
      "php artisan serve",
      "php laravel start"
    ],
    "correct_answers": [
      "php artisan serve"
    ]
  },
  {
    "id": "q253",
    "page": 253,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A student wants to copy CodeIgniter syntax directly into Laravel routes. What is the best guidance?",
    "options": [
      "Move Laravel views to app/Views.",
      "Compare the idea, then use Laravel's Route facade syntax.",
      "Tell them both frameworks use identical code.",
      "Avoid routes entirely."
    ],
    "correct_answers": [
      "Compare the idea, then use Laravel's Route facade syntax."
    ]
  },
  {
    "id": "q254",
    "page": 254,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A DELETE resource form can use method spoofing because HTML forms do not directly support DELETE.",
    "options": [
      "True",
      "False"
    ],
    "correct_answers": [
      "True"
    ]
  },
  {
    "id": "q255",
    "page": 255,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A Blade view uses @error('email'), but the validation rule is written for user_email. What should be checked?",
    "options": [
      "Whether field names match across form input, validation, and error display.",
      "Whether the database has a public folder.",
      "Whether every route uses GET.",
      "Whether storage:link was run twice."
    ],
    "correct_answers": [
      "Whether field names match across form input, validation, and error display."
    ]
  },
  {
    "id": "q256",
    "page": 256,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "What does php artisan storage:link do?",
    "options": [
      "Creates a public link to files stored on the public disk.",
      "Installs Breeze.",
      "Creates a database migration.",
      "Starts the local server."
    ],
    "correct_answers": [
      "Creates a public link to files stored on the public disk."
    ]
  },
  {
    "id": "q257",
    "page": 257,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "A controller stores an uploaded avatar path in the database. What should the view use to display it from public storage?",
    "options": [
      "env('avatar')",
      "asset('storage/'.$user->avatar)",
      "csrf_field($avatar)",
      "route('avatar.raw') only"
    ],
    "correct_answers": [
      "asset('storage/'.$user->avatar)"
    ]
  },
  {
    "id": "q258",
    "page": 258,
    "category": "Web System Technologies",
    "type": "multiple_choice",
    "question": "Why should the original uploaded filename not be blindly trusted?",
    "options": [
      "Blade requires every filename to be admin.",
      "Laravel cannot read filenames.",
      "It may collide with existing files or contain unsafe/unwanted naming.",
      "Original names are always encrypted."
    ],
    "correct_answers": [
      "It may collide with existing files or contain unsafe/unwanted naming."
    ]
  }
];
