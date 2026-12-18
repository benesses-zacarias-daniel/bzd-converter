package com.bzdconverter.dev

import android.os.Bundle
import androidx.activity.enableEdgeToEdge

import android.view.View
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : TauriActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)

    val raiz = findViewById<View>(android.R.id.content)
    ViewCompat.setOnApplyWindowInsetsListener(raiz) { v, insets ->
      val barras = insets.getInsets(WindowInsetsCompat.Type.systemBars())
      v.setPadding(barras.left, barras.top, barras.right, barras.bottom)
      insets
    }
    
  }
}
