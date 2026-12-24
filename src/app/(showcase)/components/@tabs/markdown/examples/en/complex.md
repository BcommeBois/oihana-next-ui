# Oihana Next UI - Documentation

## Introduction

Welcome to the documentation of **Oihana Next UI**.

### Main features

1. **Stock management**: followed in real time
2. **Automatic invoicing**: quotes made for you
3. **Product catalogue**: more than 100 references

## Example code

Here is how to use our API:

```javascript
import { OihanaAPI } from '@/api' ;

async function getProducts()
{
    const api = new OihanaAPI() ;
    const products = await api.fetchProducts() ;
    return products ;
}
```

## Price table

| Plan | Price | Delay |
|---------|------|-------|
| Discovery | €450 | 1-2 days |
| Complete | €850 | 2-3 days |
| Custom | €920 | 3-5 days |

> 💡 **Tip**: the prices may change with the quantities ordered.

## Useful links

- [Complete documentation](https://docs.example.com)
- [Technical support](https://support.example.com)

---

For more information: `contact@example.com`
