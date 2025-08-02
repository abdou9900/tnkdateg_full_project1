import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';

export default function TnkdategSite() {
  const [products, setProducts] = useState([]);
  const [lang, setLang] = useState('ar');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('products');
    if (stored) {
      setProducts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = async (e) => {
    e.preventDefault();
    const form = e.target;
    const files = Array.from(form.images.files);

    const readImages = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    );

    const newProd = {
      title: form.title.value,
      price: form.price.value,
      description: form.description.value,
      seller: form.seller.value,
      locale: lang,
      images: readImages,
    };
    setProducts([...products, newProd]);
    form.reset();
  };

  const deleteProduct = (indexToDelete) => {
    const filtered = products.filter((_, index) => index !== indexToDelete);
    setProducts(filtered);
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.seller.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-white text-gray-800 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-yellow-500">TNKDateg</h1>
        <Button variant="outline" onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}>
          {lang === 'ar' ? 'Français' : 'العربية'}
        </Button>
      </header>

      <section className="mb-6">
        <div className="p-4 border bg-gray-100 rounded-lg text-sm flex justify-between items-center">
          <span>
            {lang === 'ar'
              ? `عدد المنتجات: ${products.length}`
              : `Nombre de produits : ${products.length}`}
          </span>
          <Button
            variant="destructive"
            onClick={() => {
              if (window.confirm(lang === 'ar' ? 'هل تريد حذف كل المنتجات؟' : 'Supprimer tous les produits ?')) {
                setProducts([]);
              }
            }}
          >
            {lang === 'ar' ? 'حذف الكل' : 'Tout supprimer'}
          </Button>
        </div>
      </section>

      <section className="mb-4">
        <input
          type="text"
          placeholder={lang === 'ar' ? 'ابحث عن منتج أو بائع...' : 'Rechercher un produit ou vendeur...'}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        />
      </section>

      <section className="mb-6">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-white">
              {lang === 'ar' ? 'أضف منتجك للبيع' : 'Ajouter votre produit'}
            </Button>
          </DialogTrigger>
          <DialogContent className="p-6 bg-white rounded-xl shadow-xl max-w-lg">
            <h2 className="text-xl font-semibold mb-4">
              {lang === 'ar' ? 'نموذج البائع لإضافة منتج' : 'Formulaire du vendeur'}
            </h2>
            <form onSubmit={addProduct} className="space-y-4">
              <div>
                <label className="block mb-1">{lang === 'ar' ? 'اسم المنتج' : 'Nom du produit'}</label>
                <input name="title" required className="w-full border px-3 py-2 rounded-lg" />
              </div>
              <div>
                <label className="block mb-1">{lang === 'ar' ? 'السعر (دج)' : 'Prix (DZD)'}</label>
                <input name="price" type="number" required className="w-full border px-3 py-2 rounded-lg" />
              </div>
              <div>
                <label className="block mb-1">{lang === 'ar' ? 'الوصف' : 'Description'}</label>
                <textarea name="description" required className="w-full border px-3 py-2 rounded-lg" rows={3} />
              </div>
              <div>
                <label className="block mb-1">{lang === 'ar' ? 'اسم البائع' : 'Nom du vendeur'}</label>
                <input name="seller" required className="w-full border px-3 py-2 rounded-lg" />
              </div>
              <div>
                <label className="block mb-1">{lang === 'ar' ? 'صور المنتج (متعددة)' : 'Images du produit (multiples)'}</label>
                <input type="file" name="images" accept="image/*" multiple className="w-full border px-3 py-2 rounded-lg" />
              </div>
              <Button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-500 text-white">
                {lang === 'ar' ? 'نشر المنتج' : 'Publier le produit'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p, idx) => (
            <Card key={idx} className="border-yellow-300 shadow overflow-hidden">
              {p.images && p.images.length > 0 && (
                <div className="flex overflow-x-auto">
                  {p.images.map((imgSrc, i) => (
                    <img
                      key={i}
                      src={imgSrc}
                      alt={p.title}
                      className="w-48 h-48 object-cover border-b mr-2"
                    />
                  ))}
                </div>
              )}
              <CardContent className="p-4">
                <h3 className="text-lg font-bold mb-1">{p.title}</h3>
                <p className="mb-1">{lang === 'ar' ? 'السعر:' : 'Prix:'} {p.price} د.ج</p>
                <p className="mb-1">{lang === 'ar' ? 'البائع:' : 'Vendeur:'} {p.seller}</p>
                <p className="text-sm mb-3">{p.description}</p>
                <Button variant="destructive" onClick={() => deleteProduct(idx)} className="w-full">
                  {lang === 'ar' ? 'حذف المنتج' : 'Supprimer'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
