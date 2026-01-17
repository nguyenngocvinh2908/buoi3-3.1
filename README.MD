# 📱 Bài Tập React Native - Square Hello World

## 👤 Thông Tin

- **Họ và Tên:** Nguyễn Ngọc Vinh
- **Mã Sinh Viên:** 23810310427

---

## 📝 Nội Dung Bài Tập

### **Yêu Cầu**
Render một hình vuông (square) với background color. Bên trong hình vuông render text "Hello, world".

### **Mục Tiêu Học**
- Hiểu cách hoạt động của JSX trong React Native
- Biết cách sử dụng component `View` và `Text`
- Hiểu cách sử dụng props để truyền dữ liệu
- Biết cách định nghĩa styles với `StyleSheet`

---

## 🛠️ Công Nghệ Sử Dụng

- **React** - Library chính
- **React Native** - Framework di động
- **JSX** - Cú pháp HTML-like
- **StyleSheet** - Định nghĩa styles

---

## 📦 Cài Đặt

```bash
# Tạo project
expo init ExerciseApp

# Di chuyển vào thư mục
cd ExerciseApp

# Chạy ứng dụng
expo start
```

---

## 📄 App.js - Nội Dung Chi Tiết

```javascript
// 1. Import React (bắt buộc khi dùng JSX)
import React from 'react';

// 2. Import các component cần dùng
import { View, Text, StyleSheet } from 'react-native';

// 3. Định nghĩa styles
const styles = StyleSheet.create({
  // Container chính - chiếm toàn bộ màn hình
  container: {
    flex: 1,                    // Chiếm toàn bộ không gian
    justifyContent: 'center',   // Canh giữa theo trục Y (dọc)
    alignItems: 'center',       // Canh giữa theo trục X (ngang)
    backgroundColor: '#f5f5f5', // Màu nền xám nhạt
  },
  
  // Square - hình vuông 200x200px
  square: {
    width: 200,                 // Rộng 200 pixels
    height: 200,                // Cao 200 pixels
    backgroundColor: '#26a69a', // Màu nền xanh
    justifyContent: 'center',   // Canh giữa text theo Y
    alignItems: 'center',       // Canh giữa text theo X
    borderRadius: 10,           // Bo góc (tùy chọn)
  },
  
  // Text style
  text: {
    fontSize: 24,               // Kích thước chữ 24
    fontWeight: 'bold',         // Chữ đậm
    color: '#ffffff',           // Màu chữ trắng
  },
});

// 4. Component chính
export default function App() {
  return (
    // View chính (giống <div>)
    <View style={styles.container}>
      
      {/* Square - hình vuông */}
      <View style={styles.square}>
        
        {/* Text bên trong square */}
        <Text style={styles.text}>Hello, world</Text>
        
      </View>
      
    </View>
  );
}
```

---

## 🎯 Giải Thích Từng Phần

### **Import**
```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
```
- `React` - Bắt buộc khi dùng JSX
- `View` - Container (giống `<div>` trên web)
- `Text` - Hiển thị text (không dùng View để hiển thị text)
- `StyleSheet` - Tạo styles

### **StyleSheet.create()**
```javascript
const styles = StyleSheet.create({
  // Các style ở đây
});
```
- Định nghĩa tất cả styles cho component
- Tương tự CSS nhưng sử dụng camelCase

### **JSX Structure**
```
<View>              ← Container ngoài
  <View>            ← Square (hình vuông)
    <Text>          ← Text con
      Hello, world
    </Text>
  </View>
</View>
```

### **Props (style)**
```javascript
<View style={styles.container}>
//    ↑ Đây là prop, truyền styles vào View
```

---

## 📊 CSS Properties Chính

| Property | Ý Nghĩa | Giá Trị |
|----------|---------|--------|
| `flex: 1` | Chiếm toàn bộ không gian | 1, 2, 3... |
| `width` | Chiều rộng | px (200, 300...) |
| `height` | Chiều cao | px (200, 300...) |
| `backgroundColor` | Màu nền | #26a69a, #fff... |
| `justifyContent` | Canh giữa Y | center, space-between... |
| `alignItems` | Canh giữa X | center, flex-start... |
| `fontSize` | Kích thước chữ | 24, 16... |
| `color` | Màu chữ | #ffffff, red... |
| `fontWeight` | Độ đậm chữ | bold, normal... |
| `borderRadius` | Bo góc | 10, 50... |

---

## 🎨 Kết Quả Hiển Thị

```
┌─────────────────────────────┐
│                             │
│      ┌─────────────────┐    │
│      │ Hello, world    │    │
│      └─────────────────┘    │
│                             │
└─────────────────────────────┘

Container: xám nhạt
Square: xanh, 200x200px
Text: trắng, căn giữa
```

---

## 🔧 Khái Niệm Quan Trọng

### **1. JSX**
- Cú pháp HTML-like để viết UI
- React phải trong scope (import)
- Components phải được import

### **2. Components**
- `View` - Container (giống div)
- `Text` - Text (không dùng View để hiển thị chữ)
- Mỗi component có props khác nhau

### **3. Props**
- Cách truyền dữ liệu vào component
- Ví dụ: `style={styles.container}`
- Khác nhau tùy component

### **4. Children**
- JSX bên trong JSX khác
- View có thể chứa View khác
- Text chỉ chứa plain text

### **5. StyleSheet**
- Định nghĩa styles tập trung
- Sử dụng property names (camelCase)
- Tối ưu hơn inline styles

---

## 💡 Cách Sửa Đổi

### **Đổi Màu Square**
```javascript
square: {
  backgroundColor: '#e74c3c',  // Đỏ
  // hoặc
  backgroundColor: '#3498db',  // Xanh dương
  // hoặc
  backgroundColor: '#f39c12',  // Cam
}
```

### **Đổi Kích Thước**
```javascript
square: {
  width: 300,   // Rộng hơn
  height: 150,  // Cao hơn (thành hình chữ nhật)
}
```

### **Đổi Text**
```javascript
<Text style={styles.text}>Xin chào</Text>
```

### **Đổi Kích Thước Font**
```javascript
text: {
  fontSize: 32,  // Lớn hơn
}
```

---

## ✅ Checklist

- ✅ Import React đúng
- ✅ Import View, Text, StyleSheet
- ✅ Định nghĩa styles
- ✅ Tạo component App
- ✅ Return View chính
- ✅ View chứa square
- ✅ Square chứa Text
- ✅ Sử dụng đúng props

---

## 🚀 Chạy Ứng Dụng

```bash
# 1. Copy code vào App.js
# 2. Lưu file (Ctrl + S)
# 3. Reload (nhấn r hoặc Ctrl + R)

expo start
```

---

## 📚 Bài Học Từ Bài Tập Này

1. **JSX** - Cách viết UI declarative
2. **Components** - View vs Text, khi nào dùng
3. **Props** - Truyền dữ liệu vào component
4. **Children** - Nested components
5. **StyleSheet** - Quản lý styles
6. **Flexbox** - Canh chỉnh layouts

---

## 🎯 Kết Luận

Bài tập này dạy bạn:
- ✅ Cấu trúc cơ bản React Native
- ✅ Cách sử dụng View và Text
- ✅ Cách định nghĩa styles
- ✅ Cách truyền props
- ✅ Flexbox cơ bản

---

**Ngày cập nhật:** 17/01/2026