import express from 'express';
import studentModel from '../models/studentModel.js';
import multer from 'multer';
import path from 'path';

const router = express.Router();


const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, './uploads')
    },
    filename: (req, file, callback) => {
        let fileName = Date.now() + path.extname(file.originalname)
        callback(null, fileName)
    }

})

const fileFilter = (req, file, callback) => {
    if (file.mimetype.startsWith('image/')) {
        callback(null, true)
    } else if (file.mimetype.startsWith('application/pdf')) {
        callback(null, true)
    }
    else {
        callback('only images are allowed', false)
    }
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: (1024 * 1024 * 50)
})


//1 Read All Data Api

router.get('/', async (req, res) => {
    try {
        let data = await studentModel.find(req.body);
        res.status(200).json(data)
        console.log(data);

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

//2 Read One Data

router.get('/:id', async (req, res) => {
    try {
        let data = await studentModel.findById(req.params.id)
        if (!data) {
            res.status(404).json({ message: "Student data is not found" })
        } else {
            res.status(200).json(data)
        }
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})


//3 Insert Data & Image

router.post('/', upload.single('student_photo'), async (req, res) => {
    try {
        let data = await studentModel(req.body)
        if (req.file) {
            data.student_photo = req.file.filename;
        }
        let newStudent = await data.save();
        res.status(200).json(newStudent)
        console.log('Data saved successfully');

    } catch (error) {
        res.status(500).json({ message: error.message })
        console.log(err);

    }
})

//4 Update Data

router.put('/:id', async (req, res) => {
    try {
        // let data = await studentModel.findByIdAndUpdate()
        let data = await studentModel.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true })
        if (!data) {
            res.status(404).json({ message: "Student data not found" })
        } else {
            res.status(200).json(data)
            console.log('successfully updated :', data);

        }
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})


//5 Delete Data

router.delete('/:id', async (req, res) => {
    try {
        let data = await studentModel.findByIdAndDelete(req.params.id)
        if (!data) {
            res.status(404).json({ message: "Student data not found" })
        }
        else {
            res.status(200).json({ message: "data deleted" })
        }
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})


//6 Search Data Api

router.get('/search/:key', async (req, res) => {
    try {
        const key = req.params.key;

        const searchCon = [
            { student_name: { $regex: key, $options: 'i' } },
            { student_email: { $regex: key, $options: 'i' } }
        ]
        if (!isNaN(key)) {
            searchCon.push({ $or: [{ student_age: Number(key) }, { _id: Number(key) }] })
        }
        let data = await studentModel.find({
            $or: searchCon
        });
        if (data.length === 0) {
            return res.status(404).json({ message: "Student Not Found" });
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})


//7 Pagination Api

router.get('/page', async (req, res) => {
    try {
        const { page = 1, limit = 2 } = req.query;
        const skip = (page - 1) * limit;

        // const totalData = await studentModel.countDocuments();

        const data = await studentModel.find().skip(skip).limit((Number(limit)));

        res.json({
            // totalData,
            // totalPages: Math.ceil(totalData / limit),
            // currentPage: Number(page),
            // limit: Number(limit),
            data
        });


    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



export default router;