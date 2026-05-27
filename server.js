const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, 'html')));

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/pics', express.static(path.join(__dirname, 'pics')));


const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath);
}
app.use('/uploads', express.static(uploadsPath));

const upload = multer({ dest: 'uploads/' });

const dbConfig = {
    server: 'MIDNIGHTIS\\SQLEXPRESS',
    database: 'TechnobladeTribute',
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    authentication: {
        type: 'ntlm',
        options: {
            domain: 'MIDNIGHTIS',
            userName: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        }
    }
};

app.post('/register', async (req, res) => {
    const { email, nickname, password } = req.body;

    if (!email || !nickname || !password) {
        return res.status(400).json({ message: 'Все поля обязательны' });
    }

    try {
        const pool = await sql.connect(dbConfig);
        const checkEmail = await pool.request()
            .input('Email', sql.NVarChar, email)
            .query('SELECT COUNT(*) as count FROM Users WHERE Email = @Email');
        
        if (checkEmail.recordset[0].count > 0) {
            return res.status(400).json({ message: 'Email уже занят' });
        }

        const checkNick = await pool.request()
            .input('Nickname', sql.NVarChar, nickname)
            .query('SELECT COUNT(*) as count FROM Users WHERE Nickname = @Nickname');
        
        if (checkNick.recordset[0].count > 0) {
            return res.status(400).json({ message: 'Ник уже занят' });
        }

        await pool.request()
            .input('Email', sql.NVarChar, email)
            .input('Nickname', sql.NVarChar, nickname)
            .input('Password', sql.NVarChar, password)
            .query('INSERT INTO Users (Email, Nickname, Password) VALUES (@Email, @Nickname, @Password)');

        res.json({ message: 'Регистрация успешна!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('Email', sql.NVarChar, email)
            .input('Password', sql.NVarChar, password)
            .query('SELECT Nickname FROM Users WHERE Email = @Email AND Password = @Password');

        if (result.recordset.length === 0) {
            return res.status(400).json({ message: 'Неверный email или пароль' });
        }

        const nickname = result.recordset[0].Nickname;
        res.json({ message: 'Успешный вход', nickname });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.get('/pictures', async (req, res) => {
    const nickname = req.query.nickname || '';
    const where = nickname ? 'WHERE AuthorNickname = @Nickname' : '';
    const query = `SELECT Id, AuthorNickname, Title, FileName, FilePath FROM Pictures ${where} ORDER BY UploadDate DESC`;
    try {
        let pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('Nickname', sql.NVarChar, nickname)
            .query(query);
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка загрузки' });
    }
});

app.post('/upload', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'Нет файла' });
    const nickname = req.body.nickname || 'Гость';
    const title = req.body.title || null;
    const fileName = req.file.originalname;
    const filePath = `/uploads/${req.file.filename}`;

    try {
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('AuthorNickname', sql.NVarChar, nickname)
            .input('Title', sql.NVarChar, title)
            .input('FileName', sql.NVarChar, fileName)
            .input('FilePath', sql.NVarChar, filePath)
            .query('INSERT INTO Pictures (AuthorNickname, Title, FileName, FilePath) VALUES (@AuthorNickname, @Title, @FileName, @FilePath)');
        res.json({ message: 'Загружено!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.delete('/delete/:id', async (req, res) => {
    const id = req.params.id;
    try {
        let pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('Id', sql.Int, id)
            .query('SELECT FilePath FROM Pictures WHERE Id = @Id');
        if (result.recordset.length === 0) return res.status(404).json({ message: 'Не найдено' });

        const filePath = path.join(__dirname, result.recordset[0].FilePath);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        await pool.request()
            .input('Id', sql.Int, id)
            .query('DELETE FROM Pictures WHERE Id = @Id');

        res.json({ message: 'Удалено' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка удаления' });
    }
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/tributes', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);
        const result = await pool.request().query('SELECT * FROM Tributes ORDER BY CreatedAt DESC');
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.get('/my-tribute', async (req, res) => {
    const nickname = req.query.nickname;
    if (!nickname) return res.status(400).json({ message: 'Ник обязателен' });
    try {
        const pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('Nickname', sql.NVarChar, nickname)
            .query('SELECT * FROM Tributes WHERE AuthorNickname = @Nickname');
        res.json(result.recordset[0] || null);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.post('/tribute', async (req, res) => {
    const { nickname, message, color } = req.body;
    if (!nickname || !message || !color) return res.status(400).json({ message: 'Все поля обязательны' });

    try {
        const pool = await sql.connect(dbConfig);
        await pool.request()
            .input('Nickname', sql.NVarChar, nickname)
            .input('Message', sql.NVarChar, message)
            .input('Color', sql.NVarChar, color)
            .query(`
                MERGE Tributes AS target
                USING (VALUES (@Nickname, @Message, @Color)) AS source (AuthorNickname, Message, Color)
                ON target.AuthorNickname = source.AuthorNickname
                WHEN MATCHED THEN
                    UPDATE SET Message = source.Message, Color = source.Color, CreatedAt = DATEADD(HOUR, 3, GETUTCDATE())
                WHEN NOT MATCHED THEN
                    INSERT (AuthorNickname, Message, Color, CreatedAt) 
                    VALUES (@Nickname, @Message, @Color, DATEADD(HOUR, 3, GETUTCDATE()));
            `);
        res.json({ message: 'Опубликовано!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

app.delete('/tribute', async (req, res) => {
    const nickname = req.query.nickname;
    if (!nickname) return res.status(400).json({ message: 'Ник обязателен' });
    try {
        const pool = await sql.connect(dbConfig);
        await pool.request()
            .input('Nickname', sql.NVarChar, nickname)
            .query('DELETE FROM Tributes WHERE AuthorNickname = @Nickname');
        res.json({ message: 'Удалено' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка удаления' });
    }
});

app.post('/change-nickname', async (req, res) => {
    const { oldNickname, newNickname } = req.body;
    if (!oldNickname || !newNickname) return res.status(400).json({ message: 'Ники обязательны' });

    try {
        const pool = await sql.connect(dbConfig);

        const check = await pool.request()
            .input('NewNick', sql.NVarChar, newNickname)
            .query('SELECT COUNT(*) as count FROM Users WHERE Nickname = @NewNick');
        
        if (check.recordset[0].count > 0) {
            return res.status(400).json({ message: 'Ник уже занят' });
        }

        const transaction = new sql.Transaction(pool);
        await transaction.begin();
        try {
            await transaction.request()
                .input('Old', sql.NVarChar, oldNickname)
                .input('New', sql.NVarChar, newNickname)
                .query('UPDATE Users SET Nickname = @New WHERE Nickname = @Old');

            await transaction.request()
                .input('Old', sql.NVarChar, oldNickname)
                .input('New', sql.NVarChar, newNickname)
                .query('UPDATE Pictures SET AuthorNickname = @New WHERE AuthorNickname = @Old');

            await transaction.request()
                .input('Old', sql.NVarChar, oldNickname)
                .input('New', sql.NVarChar, newNickname)
                .query('UPDATE Tributes SET AuthorNickname = @New WHERE AuthorNickname = @Old');

            await transaction.commit();
            res.json({ message: 'Ник успешно изменён' });
        } catch (err) {
            await transaction.rollback();
            throw err;
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'html', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Сервер запущен!`);
    console.log(`Локально: http://localhost:${PORT}`);
    console.log(`В сети: http://ВАШ_IP_АДРЕС:${PORT}`);
});