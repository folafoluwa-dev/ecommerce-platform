export const saveToken = (token) => {
    localStorage.setItem("access", token.access);
    localStorage.setItem("refresh", token.refresh);
  };

export const clearToken = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  };

export const getAccessToken = () => {
    return localStorage.getItem("access");
    };

export const authFetch = (url,option={}) =>{
    const accessToken = getAccessToken();
    const headers = option.headers ? {...option.headers} : {};
    if(accessToken){
        headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return fetch(url,{...option, headers});
}