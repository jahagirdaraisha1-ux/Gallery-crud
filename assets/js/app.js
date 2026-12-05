const cl = console.log;

// Selectors

const photoForm = document.getElementById('photoForm');
const photoContainer = document.getElementById('photContainer');

const photoTitleControl = document.getElementById('photoTitle');
const photoUrlControl = document.getElementById('photoUrl');
const photoCategoryControl = document.getElementById('photoCategory');
const photoDescriptionControl = document.getElementById('photoDescription');

const addPhotoBtn = document.getElementById('addPhotoBtn');
const updatePhotoBtn = document.getElementById('updatePhotoBtn');

const searchControl = document.getElementById('searchControl');
const filterControl = document.getElementById('filterControl');


// Database

let photosArr = [
    {
        
        photoTitle: "Beautiful Nature",
        photoUrl: "https://thumbs.dreamstime.com/b/idyllic-summer-landscape-clear-mountain-lake-alps-45054687.jpg",
        photoCategory: "Nature",
        photoDescription: "Beautiful green mountains",
        photoId: "122"
    },
    {
    photoTitle: "Magical Sunset",
    photoUrl: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=600",
    photoCategory: "Nature",
    photoDescription: "A beautiful sunset with amazing sky colors",
    photoId: "123"
},
{
    photoTitle: "Beautiful Waterfall",
    photoUrl: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600",
    photoCategory: "Nature",
    photoDescription: "Peaceful waterfall surrounded by green forest",
    photoId: "124"
}
];
    

if (localStorage.getItem('photosArr')) {
    photosArr = JSON.parse(localStorage.getItem('photosArr'));
}
console.log(JSON.parse(localStorage.getItem('photosArr')))

// Save Data

function saveData() {
    localStorage.setItem('photosArr', JSON.stringify(photosArr));
}


// Create Functionality

function createList(arr) {

    let result = '';

    arr.forEach((ele) => {

        result += `
            <div class="col-md-4">

                <div class="photo-card">

                    <img src="${ele.photoUrl}" alt="${ele.photoTitle}">

                    <div class="photo-content">

                        <h5>${ele.photoTitle}</h5>

                        <span class="category-badge">
                            ${ele.photoCategory}
                        </span>

                        <p class="photo-description">
                            ${ele.photoDescription}
                        </p>

                        <div class="d-flex justify-content-between">

                            <button
                                class="btn edit-btn"
                                data-id="${ele.photoId}"
                                onclick="onEdit(this)">
                                Edit
                            </button>

                            <button
                                class="btn remove-btn"
                                data-id="${ele.photoId}"
                                onclick="onRemove(this)">
                                Remove
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        `;
    });

    photoContainer.innerHTML = result;
}

createList(photosArr);


// Add Functionality

function onPhotoAdd(eve) {

    eve.preventDefault();

    let photoObj = {

        photoTitle: photoTitleControl.value,
        photoUrl: photoUrlControl.value,
        photoCategory: photoCategoryControl.value,
        photoDescription: photoDescriptionControl.value,

        photoId: crypto.randomUUID()
    };

    photosArr.push(photoObj);

    saveData();

   createList(photosArr);
        swal.fire({
            title: 'photo item Added successfully!',
            timer: 3000,
            icon: 'success'
        })

    photoForm.reset();

    
}

// Edit Functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = photosArr.find(photo => {
        return photo.photoId === EDIT_ID;
    });

    if (!EDIT_OBJ) return;

    photoTitleControl.value = EDIT_OBJ.photoTitle;
    photoUrlControl.value = EDIT_OBJ.photoUrl;
    photoCategoryControl.value = EDIT_OBJ.photoCategory;
    photoDescriptionControl.value = EDIT_OBJ.photoDescription;

    addPhotoBtn.classList.add('d-none');
    updatePhotoBtn.classList.remove('d-none');

    photoTitleControl.setAttribute('data-edit-id', EDIT_ID);
}


// Update Functionality

function onPhotoUpdate() {

    let UPDATE_ID = photoTitleControl.getAttribute('data-edit-id');

    let UPDATED_OBJ = photosArr.find(photo => {
        return photo.photoId === UPDATE_ID;
    });

    if (!UPDATED_OBJ) return;

    UPDATED_OBJ.photoTitle = photoTitleControl.value;
    UPDATED_OBJ.photoUrl = photoUrlControl.value;
    UPDATED_OBJ.photoCategory = photoCategoryControl.value;
    UPDATED_OBJ.photoDescription = photoDescriptionControl.value;

    saveData();
    createList(photosArr);
        swal.fire({
            title: 'photo item update successfully!',
            timer: 3000,
            icon: 'success'
        })

    photoForm.reset();

    updatePhotoBtn.classList.add('d-none');
    addPhotoBtn.classList.remove('d-none');

    photoTitleControl.removeAttribute('data-edit-id');

    
}


// Remove Functionality

function onRemove(ele) {

    let getconfirm = confirm('Are you sure you want to remove this photograph?');

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = photosArr.findIndex(photo => {
            return photo.photoId === REMOVE_ID;
        });

        if (removeIndex === -1) return;

        photosArr.splice(removeIndex, 1);

        saveData();
        createList(photosArr);
        swal.fire({
            title: 'photo item removed successfully!',
            timer: 3000,
            icon: 'success'
        })

        
    }
}


// Event Listeners

photoForm.addEventListener('submit', onPhotoAdd);

updatePhotoBtn.addEventListener('click', onPhotoUpdate);
