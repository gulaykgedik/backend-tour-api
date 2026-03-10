import qs from 'qs';

const formatQuery = (req, res, next) => {

        const queryObj = qs.parse(req.query);

        const fields = ['duration', 'difficulty', 'price', 'ratingsAverage', 'ratingsQuantity'];
        fields.forEach((el) => delete queryObj[el]);
        
        let queryStr = JSON.stringify(queryObj);
        queryStr = queryStr.replace(/\b(gte|gt|lte|lt|ne)\b/g, found => `$${found}`);

        const query = JSON.parse(queryStr);

        const parsedQuery = JSON.parse(queryStr);

        req.formattedQuery = parsedQuery;

        next();

};
export default formatQuery;