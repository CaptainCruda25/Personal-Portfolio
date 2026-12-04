import { Routes, Route } from 'react-router-dom'
import Header, { contents, paths, elems } from './header';

export default function Main(){
    return (
        <>
            <Routes>
                {contents.map((content, index) =>  
                    <Route key={content} path={paths[index]} element={elems[index]} />
                )}
            </Routes>
        </>
    );
}