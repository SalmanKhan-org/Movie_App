import { useEffect, useState } from "react";

const useFetch = <T>(fetchFunction:()=>Promise<T>, autofetch:boolean)=>{
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const result = await fetchFunction();
            setData(result);
            setError(null);
        } catch (error) {
            // @ts-ignore
            setError(error instanceof Error ? error  : new Error('An unexpected error occurred'));
        }finally{
            setLoading(false);
        }
    }

    const reset = () => {
        setData(null);
        setLoading(true);
        setError(null);
    }

    useEffect(() => {
            if(autofetch){
                fetchData();
            }
    }, []);
    return { data, loading, error, refetch:fetchData, reset };
}
export default useFetch;