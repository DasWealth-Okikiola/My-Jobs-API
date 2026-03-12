const express = require('express')
const router = express.Router()
const {
    getAllJobs,
    getAJob,
    createAJob,
    updateAJob,
    deleteAjob
} = require('../controllers/jobs')

router.get('/', getAllJobs)

router.post('/', createAJob)

router.get('/:id', getAJob)

router.patch('/:id', updateAJob)

router.delete('/:id', deleteAjob)

module.exports = router
