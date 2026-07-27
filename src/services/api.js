const BASE_URL = "/api/ideas";

export async function getIdeas(page, perPage, sort) {

    const response = await fetch(
        `${BASE_URL}?page[number]=${page}&page[size]=${perPage}&sort=${sort}&append[]=small_image&append[]=medium_image`
    );

    return response.json();
}