# Fake Store Angular Assessment

Angular 19 app for the Fake Store API assessment: product list, add-product form, and login with localStorage.

## Run locally

```bash
cd fake-store-app
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Demo login

The Fake Store API documents these credentials:

- Username: `mor_2314`
- Password: `83r5^_`

## What was implemented

### Question 1 — Product list

- `ProductService` calls `GET https://fakestoreapi.com/products` with `HttpClient`
- Image, title, price, category, and rating are shown on each card
- Loading and error messages
- `*ngFor` for the product grid
- `*ngIf` for the empty-state message
- Show Products / Hide Products toggle
- `ngClass` and `ngStyle` change card/price styling by price range
- `ngOnInit()` loads products
- Child `ProductCardComponent` uses `ngOnChanges()` for `@Input()` updates
- `ngOnDestroy()` unsubscribes from HTTP requests
- `console.log()` in lifecycle hooks (open DevTools Console)

### Question 2 — Add product form

- Reactive `FormGroup` with title, price, description, category, and image
- Required / min-length / min-value / URL validations and messages
- Submit builds the payload and `POST`s it to `https://fakestoreapi.com/products`
- API response is shown after success

### Question 3 — Login, localStorage, navigation

- Reactive login form with username and password validation
- `AuthService` posts to `https://fakestoreapi.com/auth/login`
- Success stores the token in `localStorage` and navigates to Products
- Failure shows an error message
- Auth guard checks the token on app load and blocks Products/Add Product when missing
- Logout removes the token and returns to Login
