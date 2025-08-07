// track the searches

import { Movie, UpdateClickCountParams } from "@/types/movie";
import { Alert } from "react-native";
import {Client, Databases, ID, Query} from 'react-native-appwrite'

const DatabaseId = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const CollectionId = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const savedCollectionId = process.env.EXPO_PUBLIC_APPWRITE_SAVED_COLLECTION_ID!;
const favoriteMovieCollectionId=process.env.EXPO_PUBLIC_APPWRITE_FAVORITE_MOVIE_COLLECTION_ID!;
const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client);

export const updateSearchCount = async(searchTerm:string, movie:Movie)=>{
    // Check if the search term already exists
  try {
    const result = await database.listDocuments(DatabaseId, CollectionId, [
      Query.equal('searchTerm', searchTerm)
    ]);
    if(result.documents.length > 0) {
        const existingDocument = result.documents[0];
        // Update the existing document
        
        await database.updateDocument(DatabaseId, CollectionId, existingDocument.$id, {
            count: existingDocument.count + 1,
        })
    }else{
        // Create a new document if it doesn't exist
        await database.createDocument(DatabaseId, CollectionId, ID.unique(), {
            searchTerm: searchTerm,
            movie_id: movie.id,
            count:1,
            poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://placeholder.co/600*400/1a1a1a/ffffff.png',
            title: movie.title,
        })
    }
  } catch (error:any) {
    throw new Error(error); // Catch and show error
  }
}

export const getTrendingMovies = async ()=> {
    try {
        const result = await database.listDocuments(DatabaseId, CollectionId, [
            Query.limit(5),
            Query.orderDesc('count'),
        ])
        return result.documents
    } catch (error:any) {
        throw new Error(error)
    }
}

export const saveMovie = async(movie:Movie)=>{
    try {
        // if the movie already exist , throw an error movie already exist otherwise create a new document
        const result = await database.listDocuments(DatabaseId, savedCollectionId, [
            Query.equal('movie_id', movie.id)
        ]);
        if(result.total>0){
            throw new Error('Movie already exists');
        }else{
            const res = await database.createDocument(DatabaseId, "689437a20021387c09a9", ID.unique(), {
                movie_id: movie.id,
                title: movie.title,
                release_date:movie.release_date,
                vote_average:movie.vote_average,
                poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://placeholder.co/600*400/1a1a1a/ffffff.png',
            });
            return res 
        }
    } catch (error:any) {
        throw new Error( error);
    }
}

export const getSavedMovies = async()=>{
    try {
        const result = await database.listDocuments(DatabaseId, savedCollectionId,[
            Query.orderDesc('$createdAt')
        ]);
        return result.documents;
    } catch (error:any) {
        throw new Error(error);
    }
}



export const updateClickCount = async({id,title,poster_path}:UpdateClickCountParams):Promise<void>=>{
    try {
        const result = await database.listDocuments(DatabaseId, favoriteMovieCollectionId,[
            Query.equal('movie_id',id)
        ]);
        if(result.total > 0){
            const existingDocument = result.documents[0];
            await database.updateDocument(DatabaseId,favoriteMovieCollectionId,existingDocument.$id,{
                click_count : existingDocument.click_count+1
            });
        }else{
            await database.createDocument(DatabaseId, favoriteMovieCollectionId,ID.unique(),{
                movie_id:id,
                click_count:1,
                poster_url:poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'https://placeholder.co/600*400/1a1a1a/ffffff.png',
                title:title
            });
        }
    } catch (error:any) {
        throw new Error(error);
    }
}

export const getFavoriteMovies = async()=>{
    try {
        const result = await database.listDocuments(DatabaseId,favoriteMovieCollectionId,[
            Query.orderDesc('click_count'),
            Query.limit(8)
        ])
        return result.documents;
    } catch (error:any) {
        throw new Error(error);
    }
}