const express=require('express')
const app=express();
app.use(express.json())
const{specs,swaggerui}=require("./swagger");

// CREATE
/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         name:
 *           type: string
 *           description: User's name
 *         email:
 *           type: string
 *           description: User's email
 *         age:
 *           type: number
 *           description: User's age
 *       example:
 *         name: John Doe
 *         email: john@example.com
 *         age: 30
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */

// app.post('/users', async (req, res) => {
//     try {
//         const user = new User(req.body);
//         await user.save();
//         res.status(201).send(user);
//     } catch (err) {
//         res.status(400).send(err);
//     }
// });

// // READ ALL
// app.get('/users', async (req, res) => {
//     try {
//         const users = await User.find();
//         res.send(users);
//     } catch (err) {
//         res.status(500).send(err);
//     }
// });

// // READ ONE
// app.get('/users/:id', async (req, res) => {
//     try {
//         const user = await User.findById(req.params.id);
//         if (!user) return res.status(404).send("User not found");
//         res.send(user);
//     } catch (err) {
//         res.status(500).send(err);
//     }
// });

// // UPDATE
// app.put('/users/:id', async (req, res) => {
//     try {
//         const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         if (!user) return res.status(404).send("User not found");
//         res.send(user);
//     } catch (err) {
//         res.status(500).send(err);
//     }
// });

// // DELETE
// app.delete('/users/:id', async (req, res) => {
//     try {
//         const user = await User.findByIdAndDelete(req.params.id);
//         if (!user) return res.status(404).send("User not found");
//         res.send("User deleted");
//     } catch (err) {
//         res.status(500).send(err);
//     }
// });