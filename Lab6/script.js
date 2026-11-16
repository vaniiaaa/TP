var user = 'Иванов Пётр';

let ObjInf = [
    {
        id: '1',
        description: 'Индивидуальная художественная фотосессия в зале с циклорамой',
        createdAt: new Date('2026-10-01T10:00:00'),
        author: 'Иванов Пётр',
        clientPhone: '+375291112233',
        photoLink: 'https://picsum.photos/seed/photo1/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-11-20T14:00:00'),
        durationHours: 2,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Винтажный стул, трость',
        costume: 'Классический',
        montage: 'Цветокоррекция одежды',
        price: 150,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '2',
        description: 'Срочное фото на паспорт и визу с легкой ретушью',
        createdAt: new Date('2026-10-02T11:30:00'),
        author: 'Петрова Анна',
        clientPhone: '+375292223344',
        photoLink: 'https://picsum.photos/seed/photo2/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-11-20T16:00:00'),
        durationHours: 0.5,
        peopleCount: 1,
        shootKind: 'Фото на паспорт',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Без костюма',
        montage: 'Замена фона',
        price: 25,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '3',
        description: 'Свадебная выездная фотосессия в парке и студии',
        createdAt: new Date('2026-10-03T09:15:00'),
        author: 'Сидоров Алексей',
        clientPhone: '+375293334455',
        photoLink: 'https://picsum.photos/seed/photo3/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-11-22T12:00:00'),
        durationHours: 4,
        peopleCount: 12,
        shootKind: 'Свадебные',
        locationType: 'На улице',
        accessories: 'Свадебный букет, бокалы, белый зонт',
        costume: 'Свадебный',
        montage: 'Коррекция причёски',
        price: 550,
        status: 'Оплачено',
        bookedByAdmin: true
    },
    {
        id: '4',
        description: 'Оцифровка и реставрация старого семейного архива',
        createdAt: new Date('2026-10-04T14:20:00'),
        author: 'Козлова Мария',
        clientPhone: '+375294445566',
        photoLink: 'https://picsum.photos/seed/photo4/160/120',
        serviceType: 'Сканирование',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-11-21T10:00:00'),
        durationHours: 1,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Без костюма',
        montage: 'Сканирование и последующая фотокоррекция',
        price: 80,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    },
    {
        id: '5',
        description: 'Корпоративная групповая съемка для IT-компании',
        createdAt: new Date('2026-10-05T16:45:00'),
        author: 'ООО «ТехноСофт»',
        clientPhone: '+375172001122',
        photoLink: 'https://picsum.photos/seed/photo5/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-11-23T15:00:00'),
        durationHours: 3,
        peopleCount: 8,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Ноутбуки, брендированные кружки',
        costume: 'Классический',
        montage: 'Замена фона',
        price: 400,
        status: 'Оплачено',
        bookedByAdmin: true
    },
    {
        id: '6',
        description: 'Широкоформатная печать фотографий на холсте',
        createdAt: new Date('2026-10-06T12:10:00'),
        author: 'Новиков Дмитрий',
        clientPhone: '+375295556677',
        photoLink: 'https://picsum.photos/seed/photo6/160/120',
        serviceType: 'Печать',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-11-24T11:00:00'),
        durationHours: 0.5,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Подрамник',
        costume: 'Без костюма',
        montage: 'Не нужен',
        price: 95,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '7',
        description: 'Глубокая ретушь и фотомонтаж рекламного постера',
        createdAt: new Date('2026-10-07T15:00:00'),
        author: 'ЗАО «БелМаркет»',
        clientPhone: '+375173004455',
        photoLink: 'https://picsum.photos/seed/photo7/160/120',
        serviceType: 'Корректировка фото',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-11-25T13:00:00'),
        durationHours: 2,
        peopleCount: 2,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Реквизит заказчика',
        costume: 'Без костюма',
        montage: 'Добавление элементов на фото',
        price: 180,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    },
    {
        id: '8',
        description: 'Семейная фотосессия с детьми в новогоднем декоре',
        createdAt: new Date('2026-10-08T17:30:00'),
        author: 'Волкова Елена',
        clientPhone: '+375296667788',
        photoLink: 'https://picsum.photos/seed/photo8/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-11-26T17:00:00'),
        durationHours: 2,
        peopleCount: 4,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Подарочные коробки, гирлянды',
        costume: 'Вечерний',
        montage: 'Цветокоррекция одежды',
        price: 220,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '9',
        description: 'Уличная портретная съемка в историческом центре',
        createdAt: new Date('2026-10-09T13:05:00'),
        author: 'Лебедев Артём',
        clientPhone: '+375297778899',
        photoLink: 'https://picsum.photos/seed/photo9/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-11-27T15:30:00'),
        durationHours: 1.5,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'На улице',
        accessories: 'Очки, шляпа, плед',
        costume: 'Классический',
        montage: 'Коррекция причёски',
        price: 130,
        status: 'Отменено',
        bookedByAdmin: false
    },
    {
        id: '10',
        description: 'Фото на документы для всей семьи на 4 человека',
        createdAt: new Date('2026-10-10T10:40:00'),
        author: 'Соколов Игорь',
        clientPhone: '+375298889900',
        photoLink: 'https://picsum.photos/seed/photo10/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-11-28T10:00:00'),
        durationHours: 1,
        peopleCount: 4,
        shootKind: 'Фото на паспорт',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Классический',
        montage: 'Цветокоррекция одежды',
        price: 75,
        status: 'Оплачено',
        bookedByAdmin: true
    },
    {
        id: '11',
        description: 'Пакетное сканирование фотопленки 35мм с цветокоррекцией',
        createdAt: new Date('2026-10-11T18:00:00'),
        author: 'Павлова Дарья',
        clientPhone: '+375331112233',
        photoLink: 'https://picsum.photos/seed/photo11/160/120',
        serviceType: 'Сканирование',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-11-28T14:00:00'),
        durationHours: 1,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Без костюма',
        montage: 'Сканирование и последующая фотокоррекция',
        price: 50,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '12',
        description: 'Печать свадебной фотокниги в твердом переплете на 30 разворотов',
        createdAt: new Date('2026-10-12T11:20:00'),
        author: 'Сидоров Алексей',
        clientPhone: '+375293334455',
        photoLink: 'https://picsum.photos/seed/photo12/160/120',
        serviceType: 'Печать',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-11-29T12:00:00'),
        durationHours: 1,
        peopleCount: 2,
        shootKind: 'Свадебные',
        locationType: 'В помещении',
        accessories: 'Подарочный футляр',
        costume: 'Без костюма',
        montage: 'Добавление элементов на фото',
        price: 210,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    },
    {
        id: '13',
        description: 'Съемка выпускного альбома для студенческой группы',
        createdAt: new Date('2026-10-13T14:50:00'),
        author: 'Староста гр. 12',
        clientPhone: '+375441234567',
        photoLink: 'https://picsum.photos/seed/photo13/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-11-30T11:00:00'),
        durationHours: 4,
        peopleCount: 20,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Мантии, конфедератки, дипломы',
        costume: 'Классический',
        montage: 'Замена фона',
        price: 680,
        status: 'Оплачено',
        bookedByAdmin: true
    },
    {
        id: '14',
        description: 'Замена фона и ретушь портрета для резюме',
        createdAt: new Date('2026-10-14T09:30:00'),
        author: 'Иванов Пётр',
        clientPhone: '+375291112233',
        photoLink: 'https://picsum.photos/seed/photo14/160/120',
        serviceType: 'Корректировка фото',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-12-01T16:00:00'),
        durationHours: 0.5,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Классический',
        montage: 'Замена фона',
        price: 35,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '15',
        description: 'Предсвадебная съемка Love Story в Ботаническом саду',
        createdAt: new Date('2026-10-15T16:15:00'),
        author: 'Кравцова Алина',
        clientPhone: '+375299998877',
        photoLink: 'https://picsum.photos/seed/photo15/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-12-02T14:00:00'),
        durationHours: 2,
        peopleCount: 2,
        shootKind: 'Свадебные',
        locationType: 'На улице',
        accessories: 'Корзина для пикника, цветы',
        costume: 'Вечерний',
        montage: 'Коррекция причёски',
        price: 240,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    },
    {
        id: '16',
        description: 'Печать партии рекламных открыток и портфолио, 100 шт.',
        createdAt: new Date('2026-10-16T12:00:00'),
        author: 'ИП Громов В.К.',
        clientPhone: '+375297654321',
        photoLink: 'https://picsum.photos/seed/photo16/160/120',
        serviceType: 'Печать',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-12-03T10:30:00'),
        durationHours: 1,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Без костюма',
        montage: 'Не нужен',
        price: 110,
        status: 'Оплачено',
        bookedByAdmin: true
    },
    {
        id: '17',
        description: 'Тематическая косплей-фотосессия с дым-машиной и цветным светом',
        createdAt: new Date('2026-10-17T19:10:00'),
        author: 'Романов Максим',
        clientPhone: '+375336549871',
        photoLink: 'https://picsum.photos/seed/photo17/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-12-04T18:00:00'),
        durationHours: 3,
        peopleCount: 3,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Неоновые лампы, бутафорский реквизит',
        costume: 'Вечерний',
        montage: 'Добавление элементов на фото',
        price: 310,
        status: 'Оплачено',
        bookedByAdmin: false
    },
    {
        id: '18',
        description: 'Художественный черно-белый портрет в стиле нуар',
        createdAt: new Date('2026-10-18T15:40:00'),
        author: 'Захарова Вероника',
        clientPhone: '+375449876543',
        photoLink: 'https://picsum.photos/seed/photo18/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №2, Минск, ул. Интернациональная, 16',
        photographer: 'Морозова Е.В.',
        sessionDate: new Date('2026-12-05T19:00:00'),
        durationHours: 1.5,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Шляпа федора, жалюзи для теней',
        costume: 'Классический',
        montage: 'Коррекция причёски',
        price: 160,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    },
    {
        id: '19',
        description: 'Срочное фото на визу США 5x5 см с проверкой биометрии',
        createdAt: new Date('2026-10-19T10:15:00'),
        author: 'Орлов Кирилл',
        clientPhone: '+375293216549',
        photoLink: 'https://picsum.photos/seed/photo19/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Иванов И.И.',
        sessionDate: new Date('2026-12-06T11:00:00'),
        durationHours: 0.5,
        peopleCount: 1,
        shootKind: 'Фото на паспорт',
        locationType: 'В помещении',
        accessories: 'Нет',
        costume: 'Без костюма',
        montage: 'Замена фона',
        price: 30,
        status: 'Отменено',
        bookedByAdmin: false
    },
    {
        id: '20',
        description: 'Реставрация поврежденного портрета с дорисовкой костюма',
        createdAt: new Date('2026-10-20T17:05:00'),
        author: 'Белова Тамара',
        clientPhone: '+375291472583',
        photoLink: 'https://picsum.photos/seed/photo20/160/120',
        serviceType: 'Корректировка фото',
        studio: 'Studio №3, Минск, ул. Ульяновская, 31',
        photographer: 'Бабич С.С.',
        sessionDate: new Date('2026-12-07T15:00:00'),
        durationHours: 2,
        peopleCount: 1,
        shootKind: 'Художественное на одного человека',
        locationType: 'В помещении',
        accessories: 'Рамка А4',
        costume: 'Классический',
        montage: 'Сканирование и последующая фотокоррекция',
        price: 125,
        status: 'Оплачено',
        bookedByAdmin: true
    }
];

class BookingList {
    constructor(objs = []) {
        this._objs = [];
        this.addAll(objs);
    }

    _validateRequiredFields(obj) {
        if (!obj || typeof obj !== 'object') return false;

        const hasValidId = typeof obj.id === 'string' && obj.id.trim().length > 0;
        const hasValidDesc = typeof obj.description === 'string' &&
                             obj.description.trim().length > 0 &&
                             obj.description.length < 200;
        const hasValidDate = obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime());
        const hasValidAuthor = typeof obj.author === 'string' && obj.author.trim().length > 0;
        const hasValidPhoto = obj.photoLink === undefined || typeof obj.photoLink === 'string';

        const hasValidService = typeof obj.serviceType === 'string' && obj.serviceType.trim().length > 0;
        const hasValidStudio = typeof obj.studio === 'string' && obj.studio.trim().length > 0;
        const hasValidPeople = typeof obj.peopleCount === 'number' && obj.peopleCount >= 1;
        const hasValidDuration = typeof obj.durationHours === 'number' && obj.durationHours > 0;

        return (
            hasValidId &&
            hasValidDesc &&
            hasValidDate &&
            hasValidAuthor &&
            hasValidPhoto &&
            hasValidService &&
            hasValidStudio &&
            hasValidPeople &&
            hasValidDuration
        );
    }

    _matchesFilter(item, filterConfig) {
        if (!filterConfig || typeof filterConfig !== 'object') return true;

        for (const key of Object.keys(filterConfig)) {
            if (key === 'sortBy' || key === 'sortOrder') continue;
            const filterVal = filterConfig[key];
            if (filterVal === undefined || filterVal === null || filterVal === '') continue;

            if (key === 'dateFrom' && item.sessionDate) {
                if (new Date(item.sessionDate) < new Date(filterVal)) return false;
                continue;
            }
            if (key === 'dateTo' && item.sessionDate) {
                if (new Date(item.sessionDate) > new Date(filterVal)) return false;
                continue;
            }

            const itemVal = item[key];
            if (typeof itemVal === 'string' && typeof filterVal === 'string') {
                if (!itemVal.toLowerCase().includes(filterVal.toLowerCase())) return false;
            } else if (itemVal !== filterVal) {
                return false;
            }
        }
        return true;
    }

    validateObj(obj) {
        return this._validateRequiredFields(obj);
    }

    getObjs(skip = 0, top = 10, filterConfig = null) {
        if (typeof skip !== 'number' || skip < 0) skip = 0;
        if (typeof top !== 'number' || top < 0) top = 10;

        let result = this._objs.filter(item => this._matchesFilter(item, filterConfig));

        const sortBy = (filterConfig && filterConfig.sortBy) ? filterConfig.sortBy : 'createdAt';
        const sortOrder = (filterConfig && filterConfig.sortOrder === 'asc') ? 1 : -1;

        result.sort((a, b) => {
            const valA = a[sortBy];
            const valB = b[sortBy];
            if (valA instanceof Date && valB instanceof Date) {
                return (valA.getTime() - valB.getTime()) * sortOrder;
            }
            if (typeof valA === 'number' && typeof valB === 'number') {
                return (valA - valB) * sortOrder;
            }
            return String(valA).localeCompare(String(valB)) * sortOrder;
        });

        return result.slice(skip, skip + top);
    }

    getObj(id) {
        if (typeof id !== 'string') return null;
        return this._objs.find(item => item.id === id) || null;
    }

    addObj(obj) {
        if (!this.validateObj(obj)) {
            console.warn('[BookingList.addObj] Объект не прошел валидацию:', obj);
            return false;
        }
        if (this.getObj(obj.id)) {
            console.warn(`[BookingList.addObj] Объект с id="${obj.id}" уже существует.`);
            return false;
        }
        if (obj.enforceOneHourRule && obj.sessionDate instanceof Date) {
            const oneHourLater = Date.now() + 60 * 60 * 1000;
            if (obj.sessionDate.getTime() < oneHourLater) {
                console.warn('[BookingList.addObj] Время фотосессии должно быть не ранее чем через 1 час!');
                return false;
            }
        }
        this._objs.push(obj);
        return true;
    }

    editObj(id, editFields) {
        if (typeof id !== 'string' || !editFields || typeof editFields !== 'object') {
            return false;
        }
        const index = this._objs.findIndex(item => item.id === id);
        if (index === -1) return false;

        const currentObj = this._objs[index];
        const updatedObj = Object.assign({}, currentObj, editFields, {
            id: currentObj.id,
            author: currentObj.author,
            createdAt: currentObj.createdAt
        });

        if (!this.validateObj(updatedObj)) {
            console.warn('[BookingList.editObj] Обновленный объект невалиден:', updatedObj);
            return false;
        }

        this._objs[index] = updatedObj;
        return true;
    }

    removeObj(id) {
        if (typeof id !== 'string') return false;
        const index = this._objs.findIndex(item => item.id === id);
        if (index === -1) return false;
        this._objs.splice(index, 1);
        return true;
    }

    addAll(objs) {
        if (!Array.isArray(objs)) return [];
        const invalidObjs = [];
        objs.forEach(obj => {
            if (!this.addObj(obj)) {
                invalidObjs.push(obj);
            }
        });
        return invalidObjs;
    }

    clear() {
        this._objs = [];
    }

    changePaymentStatus(id, newStatus) {
        const allowed = ['Ожидает оплаты', 'Оплачено', 'Отменено'];
        if (!allowed.includes(newStatus)) return false;
        return this.editObj(id, { status: newStatus });
    }

    getManagementStats(dateFrom, dateTo) {
        const from = dateFrom ? new Date(dateFrom) : new Date('2000-01-01');
        const to = dateTo ? new Date(dateTo) : new Date('2099-12-31');

        const inPeriod = this._objs.filter(item => {
            const d = item.sessionDate instanceof Date ? item.sessionDate : item.createdAt;
            return d >= from && d <= to && item.status !== 'Отменено';
        });

        const paidInPeriod = inPeriod.filter(item => item.status === 'Оплачено');

        const studioHours = {};
        let totalHours = 0;
        inPeriod.forEach(item => {
            totalHours += item.durationHours;
            studioHours[item.studio] = (studioHours[item.studio] || 0) + item.durationHours;
        });
        const studiosCount = Object.keys(studioHours).length || 1;
        const avgHoursPerStudio = +(totalHours / studiosCount).toFixed(2);

        const paidServiceTypes = {};
        paidInPeriod.forEach(item => {
            paidServiceTypes[item.serviceType] = (paidServiceTypes[item.serviceType] || 0) + 1;
        });

        const totalPeoplePaid = paidInPeriod.reduce((sum, item) => sum + item.peopleCount, 0);

        return {
            totalHours,
            avgHoursPerStudio,
            studioHours,
            paidServiceTypes,
            totalPeoplePaid,
            paidOrdersCount: paidInPeriod.length
        };
    }
}

class PhotoStudioView {
    constructor(model) {
        this._model = model;
        this._listContainer = document.getElementById('booking-list');
        this._countSpan = document.getElementById('items-count');
        this._userStatusEl = document.getElementById('user-status');
        this._analyticsContainer = document.getElementById('analytics-container');
    }

    renderUserStatus(currentUser) {
        if (this._userStatusEl) {
            this._userStatusEl.textContent = currentUser
                ? `Пользователь: ${currentUser}`
                : 'Гость';
        }
        const authElements = document.querySelectorAll('.auth-only');
        authElements.forEach(el => {
            el.style.display = currentUser ? '' : 'none';
        });
    }

    populateFilterOptions() {
        const allItems = this._model.getObjs(0, 1000);
        const services = [...new Set(allItems.map(i => i.serviceType))];
        const studios = [...new Set(allItems.map(i => i.studio))];
        const photographers = [...new Set(allItems.map(i => i.photographer))];

        this._fillSelect('filter-serviceType', services, 'Все услуги');
        this._fillSelect('filter-studio', studios, 'Все студии');
        this._fillSelect('add-serviceType', services);
        this._fillSelect('add-studio', studios);
        this._fillSelect('add-photographer', photographers);
    }

    _fillSelect(selectId, values, defaultLabel = null) {
        const selectEl = document.getElementById(selectId);
        if (!selectEl) return;
        selectEl.innerHTML = '';
        if (defaultLabel !== null) {
            const defOpt = document.createElement('option');
            defOpt.value = '';
            defOpt.textContent = defaultLabel;
            selectEl.appendChild(defOpt);
        }
        values.forEach(val => {
            if (!val) return;
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = val;
            selectEl.appendChild(opt);
        });
    }

    renderList(skip = 0, top = 25, filterConfig = null) {
        if (!this._listContainer) return;
        const items = this._model.getObjs(skip, top, filterConfig);
        this._listContainer.innerHTML = '';

        items.forEach(item => {
            const li = this._createBookingElement(item);
            this._listContainer.appendChild(li);
        });

        if (this._countSpan) {
            this._countSpan.textContent = items.length;
        }
        this.renderAnalytics();
    }

    _createBookingElement(item) {
        const li = document.createElement('li');
        li.className = 'booking-item';
        li.dataset.id = item.id;

        const statusBadgeClass =
            item.status === 'Оплачено' ? 'badge-paid' :
            item.status === 'Отменено' ? 'badge-canceled' : 'badge-pending';

        const dateStr = item.sessionDate
            ? new Date(item.sessionDate).toLocaleString('ru-RU')
            : new Date(item.createdAt).toLocaleString('ru-RU');

        const actionButtonsHtml = user
            ? `<div class="booking-actions">
                   <a href="#edit">изменить</a> |
                   <a href="#delete">удалить</a>
               </div>`
            : '';

        li.innerHTML = `
            ${item.photoLink ? `<img src="${item.photoLink}" alt="Фото брони #${item.id}">` : ''}
            <div class="booking-details">
                <div>
                    <b>Бронь №${item.id}</b> — <span>${item.author}</span>, ${item.clientPhone || 'тел. не указан'}
                    <span class="badge ${statusBadgeClass}">${item.status}</span>
                    ${item.bookedByAdmin ? '<span class="badge">По телефону</span>' : ''}
                </div>
                <div>${item.description}</div>
                <div>
                    <small>
                        <b>Услуга:</b> ${item.serviceType}, ${item.shootKind}, ${item.locationType} ·
                        <b>Зал:</b> ${item.studio} ·
                        <b>Фотограф:</b> ${item.photographer}
                    </small>
                </div>
                <div>
                    <small>
                        <b>Дата сессии:</b> ${dateStr}, ${item.durationHours} ч. ·
                        <b>Человек:</b> ${item.peopleCount} ·
                        <b>Монтаж:</b> ${item.montage} ·
                        <b>Сумма:</b> ${item.price} BYN
                    </small>
                </div>
            </div>
            ${actionButtonsHtml}
        `;
        return li;
    }

    renderAnalytics(dateFrom = null, dateTo = null) {
        if (!this._analyticsContainer) return;
        const stats = this._model.getManagementStats(dateFrom, dateTo);

        const servicesHtml = Object.entries(stats.paidServiceTypes)
            .map(([type, count]) => `<li>${type}: ${count} шт.</li>`)
            .join('');

        const studiosHtml = Object.entries(stats.studioHours)
            .map(([studio, hours]) => `<li>${studio}: ${hours} ч.</li>`)
            .join('');

        this._analyticsContainer.innerHTML = `
            <div class="analytics-box">
                <p><b>Суммарное время работы залов за период:</b> ${stats.totalHours} ч.</p>
                <p><b>Среднее количество часов работы на 1 зал:</b> ${stats.avgHoursPerStudio} ч.</p>
                <p><b>Количество человек, оплативших услуги за период:</b> ${stats.totalPeoplePaid} чел., заказов: ${stats.paidOrdersCount}</p>
                <p><b>Загрузка по залам:</b></p>
                <ul>${studiosHtml}</ul>
                <p><b>Типы оплаченных услуг за период:</b></p>
                <ul>${servicesHtml}</ul>
            </div>
        `;
    }
}

const bookingModel = new BookingList(ObjInf);
const studioView = new PhotoStudioView(bookingModel);

document.addEventListener('DOMContentLoaded', () => {
    studioView.renderUserStatus(user);
    studioView.populateFilterOptions();
    studioView.renderList(0, 25);
});

const PhotoStudioApp = (function (model, view) {
    let currentFilter = null;

    function addObj(newObj) {
        const added = model.addObj(newObj);
        if (added) {
            view.populateFilterOptions();
            view.renderList(0, 25, currentFilter);
            console.log(`[DOM] Бронь id="${newObj.id}" успешно добавлена и отрисована.`);
        }
        return added;
    }

    function removeObj(id) {
        const removed = model.removeObj(id);
        if (removed) {
            view.renderList(0, 25, currentFilter);
            console.log(`[DOM] Бронь id="${id}" удалена со страницы.`);
        }
        return removed;
    }

    function editObj(id, editFields) {
        const edited = model.editObj(id, editFields);
        if (edited) {
            view.renderList(0, 25, currentFilter);
            console.log(`[DOM] Бронь id="${id}" обновлена на странице.`);
        }
        return edited;
    }

    function getObjs(skip = 0, top = 10, filterConfig = null) {
        currentFilter = filterConfig;
        view.renderList(skip, top, filterConfig);
        return model.getObjs(skip, top, filterConfig);
    }

    function getObj(id) {
        return model.getObj(id);
    }

    function validateObj(obj) {
        return model.validateObj(obj);
    }

    function setUser(newUserName) {
        user = newUserName;
        view.renderUserStatus(user);
        view.renderList(0, 25, currentFilter);
        console.log(`[DOM] Пользователь изменен на: ${user || 'Гость'}`);
    }

    function getReport(dateFrom, dateTo) {
        view.renderAnalytics(dateFrom, dateTo);
        return model.getManagementStats(dateFrom, dateTo);
    }

    return {
        addObj,
        removeObj,
        editObj,
        getObjs,
        getObj,
        validateObj,
        setUser,
        getReport,
        model,
        view
    };
})(bookingModel, studioView);

window.PhotoStudioApp = PhotoStudioApp;
window.addObj = PhotoStudioApp.addObj;
window.removeObj = PhotoStudioApp.removeObj;
window.editObj = PhotoStudioApp.editObj;
window.getObjs = PhotoStudioApp.getObjs;
window.getObj = PhotoStudioApp.getObj;
window.validateObj = PhotoStudioApp.validateObj;
window.setUser = PhotoStudioApp.setUser;
window.getReport = PhotoStudioApp.getReport;

window.runTests = function () {
    console.group('=== ТЕСТИРОВАНИЕ МЕТОДОВ ===');

    console.log('1. getObjs(0, 5) — первые 5 объектов:', getObjs(0, 5));
    console.log('2. getObjs(5, 5) — следующие 5 объектов:', getObjs(5, 5));
    console.log('3. getObjs(0, 10, { serviceType: "Печать", status: "Оплачено" }) — фильтрация:',
        getObjs(0, 10, { serviceType: 'Печать', status: 'Оплачено' })
    );

    console.log('4. getObj("3") — получение объекта по ID:', getObj('3'));
    console.log('5. getObj("999") — несуществующий ID:', getObj('999'));

    console.log('6. validateObj — проверка невалидного объекта:', validateObj({ id: '99', description: 'Тест' }));

    const validNewBooking = {
        id: '21',
        description: 'Групповая съемка в студии',
        createdAt: new Date(),
        author: 'Тестовый Клиент',
        clientPhone: '+375290000000',
        photoLink: 'https://picsum.photos/seed/photo21/160/120',
        serviceType: 'Фотографирование',
        studio: 'Studio №1, Минск, пр. Независимости, 58',
        photographer: 'Бабич С.С.',
        sessionDate: new Date(Date.now() + 3 * 3600 * 1000),
        durationHours: 2,
        peopleCount: 5,
        shootKind: 'Групповое',
        locationType: 'В помещении',
        accessories: 'Зонт, стулья',
        costume: 'Классический',
        montage: 'Замена фона',
        price: 250,
        status: 'Ожидает оплаты',
        bookedByAdmin: false
    };

    console.log('7. addObj(validNewBooking) — добавление новой брони:', addObj(validNewBooking));
    console.log('8. addObj — попытка добавить невалидный объект:', addObj({ id: '', description: '' }));

    console.log('9. editObj("21", { description: "Обновленное описание и оплата", status: "Оплачено" }):',
        editObj('21', { description: 'Обновленное описание и оплата', status: 'Оплачено' })
    );
    console.log('   Проверка после editObj("21"):', getObj('21'));

    console.log('10. Аналитика руководителя getReport():', getReport());

    getObjs(0, 25, null);
    console.groupEnd();
};