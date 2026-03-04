import type { Product } from '@/lib/products';

type Props = {
    action: (formData: FormData) => Promise<void>;
    product?: Product;
    isEdit?: boolean;
};

export default function ProductForm({ action, product, isEdit }: Props) {
    const notesTop = product?.notes.top?.join(', ') ?? '';
    const notesHeart = product?.notes.heart?.join(', ') ?? '';
    const notesBase = product?.notes.base?.join(', ') ?? '';

    return (
        <form action={action} className="adminForm" encType="multipart/form-data">
            <div className="adminFormGrid">
                {/* Slug */}
                <div className="adminField adminFieldFull">
                    <label className="adminLabel" htmlFor="slug">
                        Slug <span className="adminLabelHint">(URL-də istifadə olunur, dəyişdirilməz)</span>
                    </label>
                    <input
                        id="slug"
                        name="slug"
                        type="text"
                        required
                        defaultValue={product?.slug}
                        readOnly={isEdit}
                        className={`adminInput ${isEdit ? 'adminInputReadonly' : ''}`}
                        placeholder="oud-nobile"
                    />
                </div>

                {/* Title */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="title">Ad</label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        required
                        defaultValue={product?.title}
                        className="adminInput"
                        placeholder="Oud Nobile"
                    />
                </div>

                {/* Family */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="family">Ətir Ailəsi</label>
                    <input
                        id="family"
                        name="family"
                        type="text"
                        required
                        defaultValue={product?.family}
                        className="adminInput"
                        placeholder="Odunlu və Ədviyyatlı"
                    />
                </div>

                {/* Year */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="year">İl</label>
                    <input
                        id="year"
                        name="year"
                        type="number"
                        min="2000"
                        max="2099"
                        defaultValue={product?.year}
                        className="adminInput"
                        placeholder="2024"
                    />
                </div>

                {/* Price */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="price">Qiymət</label>
                    <input
                        id="price"
                        name="price"
                        type="text"
                        defaultValue={product?.price}
                        className="adminInput"
                        placeholder="280 AZN"
                    />
                </div>

                {/* Image Upload */}
                <div className="adminField adminFieldFull">
                    <label className="adminLabel" htmlFor="image">Məhsul Şəkli</label>
                    {isEdit && product?.image && (
                        <div style={{ marginBottom: '0.5rem' }}>
                            <img src={product.image} alt="Current" style={{ height: '80px', borderRadius: '4px' }} />
                        </div>
                    )}
                    <input type="hidden" name="existing_image" value={product?.image || ''} />
                    <input
                        id="image"
                        name="image"
                        type="file"
                        accept="image/*"
                        required={!isEdit}
                        className="adminInput"
                    />
                </div>

                {/* Description */}
                <div className="adminField adminFieldFull">
                    <label className="adminLabel" htmlFor="description">Açıqlama</label>
                    <textarea
                        id="description"
                        name="description"
                        required
                        rows={4}
                        defaultValue={product?.description}
                        className="adminInput adminTextarea"
                        placeholder="Məhsul haqqında qısa məlumat..."
                    />
                </div>

                {/* Notes — divider */}
                <div className="adminFieldFull adminSectionLabel">
                    Ətir notları <span className="adminLabelHint">(vergüllə ayırın)</span>
                </div>

                {/* Notes Top */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="notes_top">Üst notlar</label>
                    <input
                        id="notes_top"
                        name="notes_top"
                        type="text"
                        defaultValue={notesTop}
                        className="adminInput"
                        placeholder="Zəfəran, Berqamot, Hil"
                    />
                </div>

                {/* Notes Heart */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="notes_heart">Ürək notları</label>
                    <input
                        id="notes_heart"
                        name="notes_heart"
                        type="text"
                        defaultValue={notesHeart}
                        className="adminInput"
                        placeholder="Ud, Qızılgül, Buxur"
                    />
                </div>

                {/* Notes Base */}
                <div className="adminField">
                    <label className="adminLabel" htmlFor="notes_base">Baza notları</label>
                    <input
                        id="notes_base"
                        name="notes_base"
                        type="text"
                        defaultValue={notesBase}
                        className="adminInput"
                        placeholder="Sidr, Dəri, Müşk"
                    />
                </div>
            </div>

            <div className="adminFormActions">
                <button type="submit" className="adminBtn adminBtnPrimary">
                    {isEdit ? 'Yadda saxla' : 'Məhsul yarat'}
                </button>
            </div>
        </form>
    );
}
