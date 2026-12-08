import fs from "fs"
import uploadOnCloudinary from "../config/cloudinary.js"
import Product from "../model/productModel.js"


export const addProduct = async (req,res) => {
    const image1File = req.files?.image1?.[0]?.path
    const image2File = req.files?.image2?.[0]?.path
    const image3File = req.files?.image3?.[0]?.path
    const image4File = req.files?.image4?.[0]?.path

    try {
        let {name,description,price,category,subCategory,sizes,bestseller} = req.body

        if (!image1File || !image2File || !image3File || !image4File) {
            return res.status(400).json({ message: "All 4 product images are required" })
        }

        let image1 = await uploadOnCloudinary(image1File)
        let image2 = await uploadOnCloudinary(image2File)
        let image3 = await uploadOnCloudinary(image3File)
        let image4 = await uploadOnCloudinary(image4File)

        if (!image1 || !image2 || !image3 || !image4) {
            return res.status(500).json({ message: "Failed to upload one or more images to Cloudinary" })
        }

        let parsedSizes = []
        if (sizes) {
            parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes
        }
        
        let productData = {
            name,
            description,
            price :Number(price),
            category,
            subCategory,
            sizes :parsedSizes,
            bestseller :bestseller === "true" || bestseller === true,
            date :Date.now(),
            image1,
            image2,
            image3,
            image4
            
        }

        const product = await Product.create(productData)

        return res.status(201).json(product)

    } catch (error) {
          console.log("AddProduct error:", error)
    return res.status(500).json({message:`AddProduct error: ${error.message || error}`})
    } finally {
        for (const filePath of [image1File, image2File, image3File, image4File]) {
            if (filePath && fs.existsSync(filePath)) {
                fs.unlinkSync(filePath)
            }
        }
    }
    
}


export const listProduct = async (req,res) => {
     
    try {
        const product = await Product.find({});
        return res.status(200).json(product)

    } catch (error) {
        console.log("ListProduct error")
    return res.status(500).json({message:`ListProduct error ${error}`})
    }
}

export const removeProduct = async (req,res) => {
    try {
        let {id} = req.params;
        const product = await Product.findByIdAndDelete(id)
         return res.status(200).json(product)
    } catch (error) {
        console.log("RemoveProduct error")
    return res.status(500).json({message:`RemoveProduct error ${error}`})
    }
    
}
