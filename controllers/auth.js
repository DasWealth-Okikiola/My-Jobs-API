const User = require('../models/User')
const { StatusCodes } = require('http-status-codes')
const { BadRequestError, UnauthenticatedError } = require('../errors')

const register = async (req, res) => {
    const user = await User.create({ ...req.body })
    const token = user.createToken()
    res.status(StatusCodes.CREATED).json({ user: { name: user.name }, token })
}

const login = async (req, res) => {
    const { email, password } = req.body
    if ( !email || !password ) {
        throw new BadRequestError(' Please Input Email and Password')
    }
    const user = await User.findOne({email})
     
    if (!user) {
        throw new UnauthenticatedError(' Invalid Credentials')
    }
    // compare password
    const passwordMatched = await user.comparePassword(password)
    if (!passwordMatched) {
        throw new UnauthenticatedError( ' Wrong Password' )
    }

    const token = user.createToken()
    res.status(StatusCodes.OK).json({ user: { name: user.name }, token })
}

module.exports = {
    register,
    login
}
