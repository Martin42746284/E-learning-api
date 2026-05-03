-- ========================
-- INSERT INSTRUCTORS
-- ========================
INSERT INTO instructors (name, email, specialty)
VALUES
('John Doe', 'john.doe@email.com', 'Web Development'),
('Jane Smith', 'jane.smith@email.com', 'Data Science'),
('Michael Brown', 'michael.brown@email.com', 'Cybersecurity');

-- ========================
-- INSERT STUDENTS
-- ========================
INSERT INTO students (name, email, phone)
VALUES
('Alice Johnson', 'alice@email.com', '0340000001'),
('Bob Williams', 'bob@email.com', '0340000002'),
('Martin Doue', 'doue@email.com', '0340009000'),  -- virgule manquante corrigée
('Charlie Davis', 'charlie@email.com', '0340000003');

-- ========================
-- INSERT COURSES
-- (instructor_id = 1, 2, 3)
-- ========================
INSERT INTO courses (title, description, price, duration_hours, instructor_id)
VALUES
('Node.js Basics', 'Learn Node.js from scratch', 50000.00, 10, 1),
('Advanced React', 'Deep dive into React.js', 75000.00, 15, 1),
('Python for Data Science', 'Data analysis with Python', 80000.00, 20, 2),
('Machine Learning Intro', 'Basics of ML', 90000.00, 25, 2),
('Ethical Hacking', 'Introduction to cybersecurity', 100000.00, 30, 3);

-- ========================
-- INSERT ENROLLMENTS
-- course_id max = 5, student_id max = 4
-- ========================
INSERT INTO enrollments (student_id, course_id, status, payment_status)
VALUES
(1, 1, 'active', 'paid'),
(2, 3, 'pending', 'paid'),
(3, 5, 'active', 'unpaid'),   -- course_id 6 n'existe pas → corrigé en 5
(2, 5, 'pending', 'paid'),
(4, 4, 'pending', 'unpaid'),
(2, 2, 'active', 'unpaid');